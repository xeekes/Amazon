// BLL/Interfaces/IAttributeService.cs
using Amazon.BLL.DTO;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Amazon.BLL.Interfaces
{
    public interface IAttributeService
    {
        Task<IEnumerable<AttributeWithValuesDTO>> GetByCategoryIdAsync(int categoryId);

    }
}
