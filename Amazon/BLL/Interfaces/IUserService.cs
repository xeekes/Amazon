using System.Collections.Generic;
using System.Threading.Tasks;
using Amazon.BLL.DTO;
using Microsoft.AspNetCore.Http;

namespace Amazon.BLL.Interfaces
{
    public interface IUserService

    {
        Task UpdateByUserAsync(int userId, UpdateUserDTO dto);
        Task UpdatePhotoAsync(int userId, IFormFile photo);

        Task<IEnumerable<UserDTO>> GetAllAsync();
        Task<UserDTO> GetByIdAsync(int id);
        Task AddAsync(UserDTO dto);
        Task UpdateAsync(UserDTO dto);
        Task DeleteAsync(int id);
    }
}
