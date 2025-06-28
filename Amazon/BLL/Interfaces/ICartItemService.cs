using System.Collections.Generic;
using System.Threading.Tasks;
using Amazon.BLL.DTO;

namespace Amazon.BLL.Interfaces
{
    public interface ICartItemService
    {
        Task<IEnumerable<CartItemDTO>> GetAllAsync();
        Task<CartItemDTO> GetByIdAsync(int id);
        Task AddAsync(CartItemDTO dto);
        Task UpdateAsync(CartItemDTO dto);
        Task DeleteAsync(int id);
        Task<IEnumerable<CartItemDTO>> GetByUserIdAsync(int userId);
        Task MergeLocalCartAsync(int userId, List<MergeCartItemDTO> localCart);


    }
}
