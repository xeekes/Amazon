// Amazon.BLL.MappingProfiles.MappingProfile.cs
using AutoMapper;
using Amazon.BLL.DTO;
using Amazon.DAL.Entities;

namespace Amazon.BLL.MappingProfiles
{
    public class ReviewProfile : Profile
    {
        public ReviewProfile()
        {
            // Прочие маппинги...

            CreateMap<Review, ReviewDTO>()
                .ForMember(dest => dest.UserName, opt => opt.MapFrom(src => src.User.Name)); // если Review → User навигационное свойство

            CreateMap<ReviewDTO, Review>();
        }
    }
}
