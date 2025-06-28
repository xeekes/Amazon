using AutoMapper;
using Amazon.DAL.Entities;
using Amazon.BLL.DTO;

namespace Amazon.BLL.MappingProfiles
{
    public class ProductProfile : Profile
    {
        public ProductProfile()
        {
            // Product → ProductDTO
            CreateMap<Product, ProductDTO>()
                .ForMember(dest => dest.CategoryName, opt => opt.MapFrom(src => src.Category.Name))
                .ForMember(dest => dest.Attributes, opt => opt.MapFrom(src => src.Attributes));

            // ProductDTO → Product
            CreateMap<ProductDTO, Product>()
                .ForMember(dest => dest.Attributes, opt => opt.Ignore()); // мы добавляем атрибуты вручную

            // ProductAttribute ↔ ProductAttributeDTO
            CreateMap<ProductAttribute, ProductAttributeDTO>()
                .ForMember(dest => dest.AttributeDefinitionId, opt => opt.MapFrom(src => src.AttributeDefinitionId))
                .ForMember(dest => dest.Value, opt => opt.MapFrom(src => src.Value));

            CreateMap<ProductAttributeDTO, ProductAttribute>();
        }
    }
}
