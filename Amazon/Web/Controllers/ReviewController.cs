using Amazon.BLL.DTO;
using Amazon.BLL.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace Amazon.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ReviewsController : ControllerBase
    {
        private readonly IReviewService _service;

        public ReviewsController(IReviewService service)
        {
            _service = service;
        }

        // Получить все отзывы по productId
        [HttpGet("product/{productId}")]
        public async Task<IActionResult> GetByProductId(int productId)
        {
            var reviews = await _service.GetByProductIdAsync(productId);
            return Ok(reviews);
        }

        // Получить конкретный отзыв по его id
        [HttpGet("{id}")]
        public async Task<IActionResult> Get(int id)
        {
            var review = await _service.GetByIdAsync(id);
            return Ok(review);
        }


        [Authorize]
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] ReviewDTO dto)
        {
            try
            {
                // получаем userId из токена
                var userIdString = User.FindFirstValue(ClaimTypes.NameIdentifier);
                if (string.IsNullOrEmpty(userIdString)) return BadRequest("User ID not found");

                dto.UserId = int.Parse(userIdString); // <- добавляем userId в DTO

                await _service.AddReviewAsync(dto);
                return Ok();
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Server error: {ex.Message}");
            }
        }

        // Обновить отзыв
        [HttpPut]
        public async Task<IActionResult> Update([FromBody] ReviewDTO dto)
        {
            await _service.UpdateReviewAsync(dto);
            return Ok();
        }

        // Удалить отзыв
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            await _service.DeleteReviewAsync(id);
            return Ok();
        }
    }
}
