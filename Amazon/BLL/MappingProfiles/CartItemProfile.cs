using AutoMapper;
using Amazon.BLL.DTO;
using Amazon.DAL.Entities;

namespace Amazon.BLL.MappingProfiles
{
    public class CartItemProfile : Profile
    {
        public CartItemProfile()
        {
            CreateMap<CartItem, CartItemDTO>().ReverseMap();
        }
    }
}