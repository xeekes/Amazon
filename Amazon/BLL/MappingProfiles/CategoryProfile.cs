using AutoMapper;
using Amazon.DAL.Entities;
using Amazon.BLL.DTO;

namespace Amazon.BLL.MappingProfiles
{
    public class CategoryProfile : Profile
    {
        public CategoryProfile()
        {
            CreateMap<Category, CategoryDTO>().ReverseMap();
        }
    }
}
