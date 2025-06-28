using System.Collections.Generic;
using System.Threading.Tasks;
using Amazon.BLL.DTO;

namespace Amazon.BLL.Interfaces
{
    public interface IUserService
    {
        Task<IEnumerable<UserDTO>> GetAllAsync();
        Task<UserDTO> GetByIdAsync(int id);
        Task AddAsync(UserDTO dto);
        Task UpdateAsync(UserDTO dto);
        Task DeleteAsync(int id);
    }
}
