using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class BannersController : ControllerBase
{
    private readonly IBannerService _bannerService;

    public BannersController(IBannerService bannerService)
    {
        _bannerService = bannerService;
    }

    [HttpGet]
    public async Task<IActionResult> Get()
    {
        var banners = await _bannerService.GetActiveBannersAsync();
        return Ok(banners);
    }
}
