using AutoMapper;
using Amazon.BLL.DTO;
using Amazon.DAL.Entities;

namespace Amazon.BLL.MappingProfiles
{
    public class SellerProfile : Profile
    {
        public SellerProfile()
        {
            CreateMap<Seller, SellerDTO>().ReverseMap();
        }
    }
}