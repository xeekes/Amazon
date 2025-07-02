using Amazon.BLL.DTO;
using Amazon.BLL.Infrastructure;
using Amazon.BLL.Interfaces;
using Amazon.DAL.Entities;
using Amazon.DAL.Interfaces;
using AutoMapper;
using BCrypt.Net;

using Microsoft.AspNetCore.Http;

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
        public async Task UpdateByUserAsync(int userId, UpdateUserDTO dto)
        {
            var user = await _unitOfWork.Users.GetByIdAsync(userId);
            if (user == null) throw new Exception("User not found");

            if (!string.IsNullOrWhiteSpace(dto.Name)) user.Name = dto.Name;
            if (!string.IsNullOrWhiteSpace(dto.Surname)) user.Surname = dto.Surname;
            if (!string.IsNullOrWhiteSpace(dto.Email)) user.Email = dto.Email;

            if (!string.IsNullOrEmpty(dto.Password))
            {
                if (string.IsNullOrEmpty(dto.CurrentPassword)) throw new Exception("Current password required");
                if (!BCrypt.Net.BCrypt.Verify(dto.CurrentPassword, user.PasswordHash))
                    throw new Exception("Current password is incorrect");

                user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password);
            }

            await _unitOfWork.Save();
        }
        public async Task UpdatePhotoAsync(int userId, IFormFile photo)
        {
            var user = await _unitOfWork.Users.GetByIdAsync(userId);
            if (user == null) throw new Exception("User not found");

            if (photo.Length > 0)
            {
                var uploadsDir = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "avatars");
                Directory.CreateDirectory(uploadsDir);

                var fileName = Guid.NewGuid().ToString() + Path.GetExtension(photo.FileName);
                var filePath = Path.Combine(uploadsDir, fileName);

                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await photo.CopyToAsync(stream);
                }

                user.Avatar = $"/avatars/{fileName}";
                await _unitOfWork.Save();
            }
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
