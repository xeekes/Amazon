using AutoMapper;
using Amazon.BLL.DTO;
using Amazon.DAL.Entities;

namespace Amazon.BLL.MappingProfiles
{
    public class OrderItemProfile : Profile
    {
        public OrderItemProfile()
        {
            CreateMap<OrderItem, OrderItemDTO>().ReverseMap();
        }
    }
}