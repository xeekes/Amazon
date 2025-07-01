using Amazon.BLL.DTO;
using Amazon.DAL.Entities;

namespace Amazon.BLL.Interfaces
{
    public interface IProductService
    {
        Task CreateProductAsync(ProductCreateDTO dto);
        Task UpdateProduct(ProductDTO productDto);
        Task DeleteProduct(int id);
        Task<IEnumerable<ProductDTO>> GetProducts();
        Task<IEnumerable<ProductDTO>> GetProducts(int? categoryId);
        Task<ProductDTO> GetProduct(int id); // ✅ добавили
        Task<IEnumerable<ProductDTO>> GetFilteredAsync(
            int categoryId,
            Dictionary<string, string[]> filters,
            string? sort,
            decimal? minPrice,
            decimal? maxPrice,
            List<int>? ratings);
        Task<List<AttributeDTO>> GetAllAttributesAsync();

        Task<IEnumerable<ProductDTO>> GetTrendingAsync();
        Task<IEnumerable<ProductDTO>> GetFilteredProductsAsync(int? categoryId, bool? isTrending, bool? hasDiscount);
        List<int> GetAllNestedCategoryIds(List<Category> all, int rootId);
        Task<IEnumerable<ProductDTO>> SearchWithFiltersAsync(
            string query,
            Dictionary<string, string[]> filters,
            string? sort,
            decimal? minPrice,
            decimal? maxPrice,
            List<int>? ratings
        );

        Task<IEnumerable<ProductFeatureDTO>> GetFeaturesAsync(int productId);
        Task<IEnumerable<ProductDetailDTO>> GetDetailsAsync(int productId);
        Task<IEnumerable<ProductTagDTO>> GetTagsAsync(int productId);
    }
}
