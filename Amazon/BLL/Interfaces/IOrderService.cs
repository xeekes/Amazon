using System.Collections.Generic;
using System.Threading.Tasks;
using Amazon.BLL.DTO;

namespace Amazon.BLL.Interfaces
{
    public interface IOrderService
    {
        Task<IEnumerable<OrderDTO>> GetAllAsync();
        Task<OrderDTO> GetByIdAsync(int id);
        Task<int> CreateOrderAsync(int userId);
        Task UpdateAsync(OrderDTO dto);
        Task DeleteAsync(int id);
        Task<IEnumerable<OrderDTO>> GetByUserIdAsync(int userId);
    }
}
