using System.Collections.Generic;
using System.Threading.Tasks;
using Amazon.BLL.DTO;

namespace Amazon.BLL.Interfaces
{
    public interface IOrderItemService
    {
        Task<IEnumerable<OrderItemDTO>> GetAllAsync();
        Task<OrderItemDTO> GetByIdAsync(int id);
        Task AddAsync(OrderItemDTO dto);
        Task UpdateAsync(OrderItemDTO dto);
        Task DeleteAsync(int id);
    }
}
