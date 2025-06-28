using Amazon.BLL.DTO;
using Amazon.BLL.Infrastructure;
using Amazon.BLL.Interfaces;
using Amazon.DAL.Entities;
using Amazon.DAL.Interfaces;
using AutoMapper;

namespace Amazon.BLL.Services
{
    public class UserService : IUserService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;

        public UserService(IUnitOfWork unitOfWork, IMapper mapper)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
        }

        public async Task<IEnumerable<UserDTO>> GetAllAsync()
        {
            var users = await _unitOfWork.Users.GetAllAsync();
            return _mapper.Map<IEnumerable<UserDTO>>(users);
        }

        public async Task<UserDTO> GetByIdAsync(int id)
        {
            var user = await _unitOfWork.Users.GetByIdAsync(id);
            if (user == null)
                throw new ValidationException("User not found", nameof(id));

            return _mapper.Map<UserDTO>(user);
        }

        public async Task AddAsync(UserDTO dto)
        {
            var user = _mapper.Map<User>(dto);
            await _unitOfWork.Users.AddAsync(user);
            await _unitOfWork.Save();
        }

        public async Task UpdateAsync(UserDTO dto)
        {
            var user = _mapper.Map<User>(dto);
            _unitOfWork.Users.Update(user);
            await _unitOfWork.Save();
        }

        public async Task DeleteAsync(int id)
        {
            await _unitOfWork.Users.DeleteAsync(id);
            await _unitOfWork.Save();
        }
    }
}
