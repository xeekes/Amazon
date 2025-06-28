using Amazon.BLL.DTO;
using System.Threading.Tasks;

namespace Amazon.BLL.Interfaces
{
    public interface IAuthService
    {
        Task<string> RegisterAsync(RegisterDTO dto);
        Task<LoginResponseDTO?> LoginAsync(LoginDTO dto);

    }
}
