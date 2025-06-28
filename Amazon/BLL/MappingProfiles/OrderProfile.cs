using AutoMapper;
using Amazon.BLL.DTO;
using Amazon.DAL.Entities;

namespace Amazon.BLL.MappingProfiles
{
    public class OrderProfile : Profile
    {
        public OrderProfile()
        {
            CreateMap<Order, OrderDTO>().ReverseMap();
        }
    }
}