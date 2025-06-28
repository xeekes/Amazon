using Microsoft.AspNetCore.Mvc;
using Amazon.BLL.Interfaces;
using Amazon.BLL.DTO;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

namespace Amazon.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CartItemController : ControllerBase
    {
        private readonly ICartItemService _cartItemService;

        public CartItemController(ICartItemService cartItemService)
        {
            _cartItemService = cartItemService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var items = await _cartItemService.GetAllAsync();
            return Ok(items);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var item = await _cartItemService.GetByIdAsync(id);
            if (item == null) return NotFound();
            return Ok(item);
        }

        [Authorize]
        [HttpPost]
        public async Task<IActionResult> Add([FromBody] CartItemDTO dto)
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier);
            if (userIdClaim == null)
                return Unauthorized();

            dto.UserId = int.Parse(userIdClaim.Value);
            await _cartItemService.AddAsync(dto);
            return Ok("Item added to user cart");
        }


        [HttpPut]
        public async Task<IActionResult> Update([FromBody] CartItemDTO dto)
        {
            await _cartItemService.UpdateAsync(dto);
            return Ok();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            await _cartItemService.DeleteAsync(id);
            return Ok();
        }

        [Authorize]
        [HttpGet("user")]
        public async Task<IActionResult> GetForCurrentUser()
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier);
            if (userIdClaim == null)
                return Unauthorized();

            var userId = int.Parse(userIdClaim.Value);
            var items = await _cartItemService.GetByUserIdAsync(userId);
            return Ok(items);
        }
        [HttpPost("merge")]
        [Authorize]
        public async Task<IActionResult> MergeLocalCart([FromBody] List<MergeCartItemDTO> localCart)
        {
            var userIdStr = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (!int.TryParse(userIdStr, out var userId))
                return Unauthorized();

            await _cartItemService.MergeLocalCartAsync(userId, localCart);
            return Ok();
        }


    }
}