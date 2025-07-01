using Amazon.BLL.DTO;
using Amazon.BLL.Infrastructure;
using Amazon.BLL.Interfaces;
using Amazon.DAL.Contexts;
using Amazon.DAL.Entities;
using Amazon.DAL.Interfaces;
using AutoMapper;
using Microsoft.EntityFrameworkCore;
using System.Linq;

namespace Amazon.BLL.Services
{
    public class ProductService : IProductService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly AmazonContext _context;

        public ProductService(IUnitOfWork unitOfWork, IMapper mapper, AmazonContext context)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _context = context;
        }

 

        public async Task CreateProductAsync(ProductCreateDTO dto)
        {
            var product = new Product
            {
                Name = dto.Name,
                Description = dto.Description,
                Price = dto.Price,
                ImageUrl = dto.ImageUrl,
                CategoryId = dto.CategoryId,
            };

            await _unitOfWork.Products.AddAsync(product);
            await _unitOfWork.Save();

            foreach (var attr in dto.Attributes)
            {
                var productAttr = new ProductAttribute
                {
                    ProductId = product.Id,
                    AttributeDefinitionId = attr.AttributeDefinitionId,
                    Value = attr.Value
                };

                await _unitOfWork.ProductAttributes.AddAsync(productAttr);
            }

            await _unitOfWork.Save();
        }

        public async Task UpdateProduct(ProductDTO productDto)
        {
            var product = _mapper.Map<Product>(productDto);
            _unitOfWork.Products.Update(product);
            await _unitOfWork.Save();
        }

        public async Task DeleteProduct(int id)
        {
            await _unitOfWork.Products.DeleteAsync(id); // 🔁 было Delete
            await _unitOfWork.Save();
        }

        public async Task<IEnumerable<ProductDTO>> GetProducts(int? categoryId)
        {
            IEnumerable<Product> products;

            if (categoryId.HasValue)
            {
                products = await _unitOfWork.Products.FindAsync(p => p.CategoryId == categoryId.Value);
            }
            else
            {
                products = await _unitOfWork.Products.GetAllAsync();
            }

            var productDtos = _mapper.Map<IEnumerable<ProductDTO>>(products);
            return productDtos;
        }
        //public async Task<ProductDTO> GetProduct(int id)
        //{
        //    var product = await _unitOfWork.Products.GetByIdAsync(id);
        //    if (product == null)
        //        throw new ValidationException("Product not found", nameof(id));

        //    var productDto = _mapper.Map<ProductDTO>(product);
        //    productDto.CategoryName = product.Category?.Name;

        //    return productDto;
        //}

        public async Task<ProductDTO> GetProduct(int id)
        {
            var product = await _context.Products
                .Include(p => p.Category)
                .Include(p => p.Features)
                .Include(p => p.Details)
                .Include(p => p.Tags)
                .FirstOrDefaultAsync(p => p.Id == id);

            if (product == null)
                throw new ValidationException("Product not found", nameof(id));

            var productDto = _mapper.Map<ProductDTO>(product);
            productDto.CategoryName = product.Category?.Name;

            return productDto;
        }

        public async Task<IEnumerable<ProductDTO>> GetFilteredAsync(
           int categoryId,
           Dictionary<string, string[]> filters,
           string? sort,
           decimal? minPrice,
           decimal? maxPrice,
           List<int>? ratings)
        {
            var query = _context.Products
    .Include(p => p.Attributes)
        .ThenInclude(a => a.AttributeDefinition)
    .Where(p => p.CategoryId == categoryId)
    .AsQueryable();

            // Применяем фильтры по атрибутам
            foreach (var filter in filters)
            {
                query = query.Where(p =>
                    p.Attributes.Any(a =>
                        a.AttributeDefinition.Name == filter.Key &&
                        filter.Value.Contains(a.Value)
                    )
                );
            }


            // Применяем фильтр по цене
            if (minPrice.HasValue)
                query = query.Where(p => p.Price >= minPrice.Value);

            if (maxPrice.HasValue)
                query = query.Where(p => p.Price <= maxPrice.Value);

            // Применяем фильтр по рейтингу
            if (ratings != null && ratings.Count > 0)
                query = query.Where(p => ratings.Contains((int)p.Rating));


            // Сортировка
            if (!string.IsNullOrEmpty(sort))
            {
                switch (sort)
                {
                    case "cheap":
                        query = query.OrderBy(p => p.Price);
                        break;
                    case "expensive":
                        query = query.OrderByDescending(p => p.Price);
                        break;
                    case "rating":
                        query = query.OrderByDescending(p => p.Rating);
                        break;
                }
            }

            var products = await query.ToListAsync();

            return _mapper.Map<IEnumerable<ProductDTO>>(products);
        }


        public async Task<IEnumerable<ProductDTO>> GetProducts()
        {
            var products = await _unitOfWork.Products.GetAllAsync(); // 🔁 было GetAll
            var productDtos = _mapper.Map<IEnumerable<ProductDTO>>(products);
            return productDtos;
        }
        public async Task<IEnumerable<ProductDTO>> GetTrendingAsync()
        {
            var trending = await _unitOfWork.Products.FindAsync(p => p.IsTrending);
            return _mapper.Map<IEnumerable<ProductDTO>>(trending);
        }

        public async Task<IEnumerable<ProductDTO>> GetFilteredProductsAsync(int? categoryId, bool? isTrending, bool? hasDiscount)
        {
            var query = _context.Products
                .Include(p => p.Category)
                .AsQueryable();

            if (categoryId.HasValue)
            {
                var allCategories = await _context.Categories.ToListAsync();
                var categoryIds = GetAllNestedCategoryIds(allCategories, categoryId.Value);
                query = query.Where(p => categoryIds.Contains(p.CategoryId));
            }


            if (isTrending.HasValue && isTrending.Value)
                query = query.Where(p => p.IsTrending);

            if (hasDiscount.HasValue && hasDiscount.Value)
                query = query.Where(p => p.Discount > 0);

            var products = await query.ToListAsync();
            return _mapper.Map<IEnumerable<ProductDTO>>(products);
        }
        public List<int> GetAllNestedCategoryIds(List<Category> all, int rootId)
        {
            var result = new List<int> { rootId };
            var children = all.Where(c => c.ParentId == rootId).ToList();

            foreach (var child in children)
                result.AddRange(GetAllNestedCategoryIds(all, child.Id));

            return result;
        }
        public async Task<IEnumerable<ProductDTO>> SearchWithFiltersAsync(
            string query,
            Dictionary<string, string[]> filters,
            string? sort,
            decimal? minPrice,
            decimal? maxPrice,
            List<int>? ratings)
        {
            var searchQuery = _context.Products
                .Include(p => p.Attributes).ThenInclude(a => a.AttributeDefinition)
                .Where(p => p.Name.Contains(query) || p.Description.Contains(query))
                .AsQueryable();

            foreach (var filter in filters)
            {
                if (filter.Value == null || filter.Value.Length == 0)
                    continue;

                searchQuery = searchQuery.Where(p =>
                    p.Attributes.Any(a =>
                        a.AttributeDefinition.Name == filter.Key &&
                        filter.Value.Contains(a.Value)
                    )
                );
            }


            // Цена
            if (minPrice.HasValue)
                searchQuery = searchQuery.Where(p => p.Price >= minPrice.Value);
            if (maxPrice.HasValue)
                searchQuery = searchQuery.Where(p => p.Price <= maxPrice.Value);

            // Рейтинг
            if (ratings is { Count: > 0 })
                searchQuery = searchQuery.Where(p => ratings.Contains((int)p.Rating));

            // Сортировка
            searchQuery = sort switch
            {
                "cheap" => searchQuery.OrderBy(p => p.Price),
                "expensive" => searchQuery.OrderByDescending(p => p.Price),
                "rating" => searchQuery.OrderByDescending(p => p.Rating),
                _ => searchQuery
            };

            var products = await searchQuery.ToListAsync();
            return _mapper.Map<IEnumerable<ProductDTO>>(products);
        }

        public async Task<List<AttributeDTO>> GetAllAttributesAsync()
        {
            var attributes = await _context.ProductAttributes
                .Include(a => a.AttributeDefinition)
                .ToListAsync();

            var grouped = attributes
                .Where(a => a.AttributeDefinition != null)
                .GroupBy(a => a.AttributeDefinition.Name)
                .Select(g => new AttributeDTO
                {
                    Name = g.Key,
                    Values = g.Select(a => a.Value).Distinct().ToList()
                })
                .ToList();

            return grouped;
        }



        public async Task<IEnumerable<ProductFeatureDTO>> GetFeaturesAsync(int productId)
        {
            var features = await _unitOfWork.ProductFeatures.FindAsync(f => f.ProductId == productId);
            return _mapper.Map<IEnumerable<ProductFeatureDTO>>(features);
        }

        public async Task<IEnumerable<ProductDetailDTO>> GetDetailsAsync(int productId)
        {
            var details = await _unitOfWork.ProductDetails.FindAsync(d => d.ProductId == productId);
            return _mapper.Map<IEnumerable<ProductDetailDTO>>(details);
        }

        public async Task<IEnumerable<ProductTagDTO>> GetTagsAsync(int productId)
        {
            var tags = await _unitOfWork.ProductTags.FindAsync(t => t.ProductId == productId);
            return _mapper.Map<IEnumerable<ProductTagDTO>>(tags);
        }

    }
}
