using Amazon.BLL.DTO;
using Amazon.BLL.Interfaces;
using Amazon.BLL.Infrastructure;
using Amazon.DAL.Entities;
using Amazon.DAL.Interfaces;
using AutoMapper;
using Microsoft.EntityFrameworkCore;
using Amazon.DAL.Contexts;

namespace Amazon.BLL.Services
{
    public class CategoryService : ICategoryService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;

        private readonly AmazonContext _context;

        public CategoryService(IUnitOfWork unitOfWork, IMapper mapper, AmazonContext context)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _context = context;
        }


        public async Task<IEnumerable<CategoryDTO>> GetCategories()
        {
            var categories = await _unitOfWork.Categories.GetAllAsync();
            return _mapper.Map<IEnumerable<CategoryDTO>>(categories);
        }

        public async Task<CategoryDTO> GetCategory(int id)
        {
            var category = await _unitOfWork.Categories.GetByIdAsync(id);
            if (category == null)
                throw new ValidationException("Category not found", nameof(id));

            return _mapper.Map<CategoryDTO>(category);
        }

        public async Task CreateCategory(CategoryDTO categoryDto)
        {
            var category = _mapper.Map<Category>(categoryDto);
            await _unitOfWork.Categories.AddAsync(category);
            await _unitOfWork.Save();
        }

        public async Task UpdateCategory(CategoryDTO categoryDto)
        {
            var category = _mapper.Map<Category>(categoryDto);
            _unitOfWork.Categories.Update(category);
            await _unitOfWork.Save();
        }

        public async Task DeleteCategory(int id)
        {
            await _unitOfWork.Categories.DeleteAsync(id);
            await _unitOfWork.Save();
        }
        public async Task<IEnumerable<CategoryTreeDTO>> GetCategoryTreeAsync()
        {
            var categories = await _unitOfWork.Categories.GetAllWithIncludeAsync(c => c.Subcategories);
            var rootCategories = categories.Where(c => c.ParentId == null);

            return rootCategories.Select(MapTree).ToList();
        }
        public async Task<CategoryTreeDTO> GetCategoryTreeByIdAsync(int id)
        {
            var category = await _context.Categories
                .Include(c => c.Subcategories)
                .FirstOrDefaultAsync(c => c.Id == id);

            if (category == null)
                throw new ValidationException("Category not found", nameof(id));

            return MapTree(category);
        }

        private CategoryTreeDTO MapTree(Category category) => new()
        {
            Id = category.Id,
            Name = category.Name,
            ImageUrl = category.ImageUrl,
            Subcategories = category.Subcategories?.Select(MapTree).ToList() ?? new()
        };


    }
}
