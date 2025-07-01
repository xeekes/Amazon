using Amazon.BLL.DTO;
using Amazon.BLL.Interfaces;
using Amazon.BLL.Services;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;

namespace Amazon.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductsController : ControllerBase
    {
        private readonly IProductService _productService;
        private readonly IAttributeService _attributeService;

        public ProductsController(IProductService productService, IAttributeService attributeService)
        {
            _productService = productService;
            _attributeService = attributeService;
        }

        [HttpGet]
        //public async Task<IActionResult> GetAll([FromQuery] int? categoryId)
        //{
        //    var products = await _productService.GetProducts(categoryId);
        //    return Ok(products);
        //}
        [HttpGet]
        public async Task<IActionResult> GetAll(
    [FromQuery] int? categoryId,
    [FromQuery] bool? isTrending,
    [FromQuery] bool? hasDiscount)
        {
            var products = await _productService.GetFilteredProductsAsync(categoryId, isTrending, hasDiscount);
            return Ok(products);
        }



        [HttpGet("{id}")]
        public async Task<IActionResult> Get(int id)
        {
            var product = await _productService.GetProduct(id);
            return Ok(product);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] ProductCreateDTO dto)
        {
            await _productService.CreateProductAsync(dto);
            return Ok();
        }


        [HttpPut]
        public async Task<IActionResult> Update([FromBody] ProductDTO dto)
        {
            await _productService.UpdateProduct(dto);
            return Ok();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            await _productService.DeleteProduct(id);
            return Ok();
        }

        [HttpGet("attributes/all")]
        public async Task<IActionResult> GetAllAttributes()
        {
            var attributes = await _productService.GetAllAttributesAsync();
            return Ok(attributes);
        }




        // Получение атрибутов по категории
        [HttpGet("attributes/{categoryId}")]
        public async Task<IActionResult> GetAttributesByCategory(int categoryId)
        {
            var attributes = await _attributeService.GetByCategoryIdAsync(categoryId);
            return Ok(attributes);
        }
        [HttpGet("filtered")]
        public async Task<IActionResult> GetFiltered(
            [FromQuery] int categoryId,
            [FromQuery(Name = "filters")] Dictionary<string, string[]> filters,
            [FromQuery] string? sort,
            [FromQuery] decimal? minPrice,
            [FromQuery] decimal? maxPrice,
            [FromQuery(Name = "rating[]")] List<int>? ratings)
        {
            var products = await _productService.GetFilteredAsync(
                categoryId, filters, sort, minPrice, maxPrice, ratings);
            return Ok(products);
        }
        [HttpGet("search-filtered")]
        public async Task<IActionResult> SearchWithFilters(
     [FromQuery] string query,
     [FromQuery] string? filters,
     [FromQuery] string? sort,
     [FromQuery] decimal? minPrice,
     [FromQuery] decimal? maxPrice,
     [FromQuery(Name = "rating[]")] List<int>? ratings)
        {
            Dictionary<string, string[]> parsedFilters = new();

            if (!string.IsNullOrEmpty(filters))
            {
                try
                {
                    parsedFilters = JsonConvert.DeserializeObject<Dictionary<string, string[]>>(filters);
                }
                catch (Exception ex)
                {
                    return BadRequest($"Failed to parse filters: {ex.Message}");
                }
            }

            var products = await _productService.SearchWithFiltersAsync(
                query, parsedFilters, sort, minPrice, maxPrice, ratings
            );

            return Ok(products);
        }



        [HttpGet("trending")]
        public async Task<IActionResult> GetTrending()
        {
            var products = await _productService.GetTrendingAsync();
            return Ok(products);
        }

        [HttpGet("{id}/features")]
        public async Task<IActionResult> GetFeatures(int id)
        {
            var features = await _productService.GetFeaturesAsync(id);
            return Ok(features);
        }

        [HttpGet("{id}/details")]
        public async Task<IActionResult> GetDetails(int id)
        {
            var details = await _productService.GetDetailsAsync(id);
            return Ok(details);
        }

        [HttpGet("{id}/tags")]
        public async Task<IActionResult> GetTags(int id)
        {
            var tags = await _productService.GetTagsAsync(id);
            return Ok(tags);
        }


    }
}
