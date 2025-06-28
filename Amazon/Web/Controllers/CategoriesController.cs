using Amazon.BLL.DTO;
using Amazon.BLL.Interfaces;
using Amazon.DAL.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace Amazon.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CategoriesController : ControllerBase
    {
        private readonly ICategoryService _categoryService;
        private readonly IUnitOfWork _unit;

        public CategoriesController(ICategoryService categoryService, IUnitOfWork unit)
        {
            _categoryService = categoryService;
            _unit = unit;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var categories = await _categoryService.GetCategories();
            return Ok(categories);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> Get(int id)
        {
            var category = await _categoryService.GetCategoryTreeByIdAsync(id);
            return Ok(category);
        }


        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CategoryDTO category)
        {
            await _categoryService.CreateCategory(category);
            return Ok();
        }

        [HttpPut]
        public async Task<IActionResult> Update([FromBody] CategoryDTO category)
        {
            await _categoryService.UpdateCategory(category);
            return Ok();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            await _categoryService.DeleteCategory(id);
            return Ok();
        }
        [HttpGet("{categoryId}/attributes")]
        public async Task<IActionResult> GetCategoryAttributes(int categoryId)
        {
            var attributes = (await _unit.AttributeDefinitions.GetAllAsync())
                .Where(a => a.CategoryId == categoryId)
                .ToList();


            var result = attributes.Select(a => new
            {
                a.Id,
                a.Name,
                a.Type
            });

            return Ok(result);
        }
        [HttpGet("tree")]
        public async Task<IActionResult> GetCategoryTree()
        {
            var tree = await _categoryService.GetCategoryTreeAsync();
            return Ok(tree);
        }


    }
}
