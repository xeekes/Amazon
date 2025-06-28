using AutoMapper;
using Amazon.DAL.Entities;
using Amazon.BLL.DTO;

namespace Amazon.BLL.MappingProfiles
{
    public class AttributeDefinitionProfile : Profile
    {
        public AttributeDefinitionProfile()
        {
            CreateMap<AttributeDefinition, AttributeDefinitionDTO>();
        }
    }
}
