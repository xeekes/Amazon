public interface IBannerService
{
    Task<IEnumerable<BannerDTO>> GetActiveBannersAsync();
}
