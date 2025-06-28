using Amazon.DAL.Interfaces;
using AutoMapper;

public class BannerService : IBannerService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public BannerService(IUnitOfWork unitOfWork, IMapper mapper)
    {
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<IEnumerable<BannerDTO>> GetActiveBannersAsync()
    {
        var banners = await _unitOfWork.Banners.FindAsync(b => b.IsActive);
        return _mapper.Map<IEnumerable<BannerDTO>>(banners);
    }
}
