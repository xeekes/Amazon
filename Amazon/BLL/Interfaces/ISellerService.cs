using System.Collections.Generic;
using System.Threading.Tasks;
using Amazon.BLL.DTO;

namespace Amazon.BLL.Interfaces
{
    public interface ISellerService
    {
        Task<IEnumerable<SellerDTO>> GetAllAsync();
        Task<SellerDTO> GetByIdAsync(int id);
        Task AddAsync(SellerDTO dto);
        Task UpdateAsync(SellerDTO dto);
        Task DeleteAsync(int id);
    }
}
