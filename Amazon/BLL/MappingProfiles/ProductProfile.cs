using AutoMapper;
using Amazon.DAL.Entities;
using Amazon.BLL.DTO;
using System.Linq;

namespace Amazon.BLL.MappingProfiles
{
    public class ProductProfile : Profile
    {
        public ProductProfile()
        {
            // Product → ProductDTO
            CreateMap<Product, ProductDTO>()
                .ForMember(dest => dest.CategoryName, opt => opt.MapFrom(src => src.Category != null ? src.Category.Name : null))
                .ForMember(dest => dest.Attributes, opt => opt.MapFrom(src => src.Attributes))
                .ForMember(dest => dest.Features, opt => opt.MapFrom(src => src.Features))
                .ForMember(dest => dest.Details, opt => opt.MapFrom(src => src.Details))
                .ForMember(dest => dest.Tags, opt => opt.MapFrom(src => src.Tags));

            // ProductDTO → Product
            CreateMap<ProductDTO, Product>()
                .ForMember(dest => dest.Attributes, opt => opt.Ignore())
                .ForMember(dest => dest.Features, opt => opt.Ignore())
                .ForMember(dest => dest.Details, opt => opt.Ignore())
                .ForMember(dest => dest.Tags, opt => opt.Ignore());

            // ProductAttribute ↔ DTO
            CreateMap<ProductAttribute, ProductAttributeDTO>()
                .ForMember(dest => dest.AttributeDefinitionId, opt => opt.MapFrom(src => src.AttributeDefinitionId))
                .ForMember(dest => dest.Value, opt => opt.MapFrom(src => src.Value));

            CreateMap<ProductAttributeDTO, ProductAttribute>();

            // 🔥 Обязательно добавь обратные маппинги
            CreateMap<ProductFeature, ProductFeatureDTO>();
            CreateMap<ProductFeatureDTO, ProductFeature>();

            CreateMap<ProductDetail, ProductDetailDTO>();
            CreateMap<ProductDetailDTO, ProductDetail>();

            CreateMap<ProductTag, ProductTagDTO>();
            CreateMap<ProductTagDTO, ProductTag>();
        }
    }
}
