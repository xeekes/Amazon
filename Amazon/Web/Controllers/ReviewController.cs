using Amazon.BLL.DTO;
using Amazon.BLL.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using System.Text.Json; // добавь наверху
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
                var userIdString = User.FindFirstValue(ClaimTypes.NameIdentifier);
                if (string.IsNullOrEmpty(userIdString)) return BadRequest("User ID not found");

                dto.UserId = int.Parse(userIdString);
                dto.Images = dto.Images ?? new List<string>(); // если null

                await _service.AddReviewAsync(dto);
                return Ok();
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Server error: {ex.Message}");
            }
        }

        [Authorize]
        [HttpPost("with-images")]
        public async Task<IActionResult> CreateWithImages([FromForm] ReviewCreateWithImagesDTO dto)
        {
            if (!ModelState.IsValid)
            {
                Console.WriteLine(JsonSerializer.Serialize(ModelState));
                return BadRequest(ModelState);
            }
            Console.WriteLine($"ProductId: {dto.ProductId}");
            Console.WriteLine($"Text: {dto.Text}");
            Console.WriteLine($"Rating: {dto.Rating}");
            Console.WriteLine($"Images.Count: {dto.Images?.Count}");
            try
            {
                var userIdString = User.FindFirstValue(ClaimTypes.NameIdentifier);
                if (string.IsNullOrEmpty(userIdString))
                    return BadRequest("User ID not found");
                //var userIdString = "9"; // временно для теста, заменить на существующий ID пользователя



                var imageUrls = new List<string>();

                foreach (var file in dto.Images)
                {
                    if (file.Length > 0)
                    {
                        // Генерируем уникальное имя и сохраняем в папку wwwroot/review-images
                        var fileName = Guid.NewGuid().ToString() + Path.GetExtension(file.FileName);
                        var filePath = Path.Combine("wwwroot/images/reviews", fileName);

                        using (var stream = new FileStream(filePath, FileMode.Create))
                        {
                            await file.CopyToAsync(stream);
                        }

                        imageUrls.Add($"/images/reviews/{fileName}");
                    }
                }

                var reviewDto = new ReviewDTO
                {
                    ProductId = dto.ProductId,
                    Text = dto.Text,
                    Title = dto.Title,
                    Rating = dto.Rating,
                    UserId = int.Parse(userIdString),
                    Images = imageUrls
                };

                await _service.AddReviewAsync(reviewDto);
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
