// BLL/Services/AttributeService.cs
using Amazon.BLL.DTO;
using Amazon.BLL.Interfaces;
using Amazon.DAL.Interfaces;
using AutoMapper;
using System.Collections.Generic;
using System.Threading.Tasks;
using System.Linq;
using Microsoft.EntityFrameworkCore;

namespace Amazon.BLL.Services
{
    public class AttributeService : IAttributeService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;

        public AttributeService(IUnitOfWork unitOfWork, IMapper mapper)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
        }

        public async Task<IEnumerable<AttributeWithValuesDTO>> GetByCategoryIdAsync(int categoryId)
        {
            var attributes = await _unitOfWork.AttributeDefinitions
                .FindAsync(a => a.CategoryId == categoryId);

            var result = new List<AttributeWithValuesDTO>();

            foreach (var attr in attributes)
            {
                var values = await _unitOfWork.ProductAttributes
                    .FindAsync(pa => pa.AttributeDefinitionId == attr.Id);

                var distinctValues = values
                    .Select(pa => pa.Value)
                    .Distinct()
                    .ToList();

                result.Add(new AttributeWithValuesDTO
                {
                    Id = attr.Id,
                    Name = attr.Name,
                    Type = attr.Type,
                    Values = distinctValues
                });
            }

            return result;
        }


    }
}
