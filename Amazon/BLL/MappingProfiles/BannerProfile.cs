using AutoMapper;

public class BannerProfile : Profile
{
    public BannerProfile()
    {
        CreateMap<Banner, BannerDTO>();
    }
}