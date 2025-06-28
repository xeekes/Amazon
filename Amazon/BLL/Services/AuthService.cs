using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Amazon.BLL.DTO;
using Amazon.BLL.Interfaces;
using Amazon.BLL.Settings;
using Amazon.DAL.Entities;
using Amazon.DAL.Interfaces;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;

namespace Amazon.BLL.Services
{
    public class AuthService : IAuthService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly PasswordHasher<User> _passwordHasher;
        private readonly JwtOptions _jwtOptions;

        public AuthService(IUnitOfWork unitOfWork, IOptions<JwtOptions> jwtOptions)
        {
            _unitOfWork = unitOfWork;
            _passwordHasher = new PasswordHasher<User>();
            _jwtOptions = jwtOptions.Value;
        }

        public async Task<string> RegisterAsync(RegisterDTO dto)
        {
            var allUsers = await _unitOfWork.Users.GetAllAsync();
            var existingUser = allUsers.FirstOrDefault(u => u.Email == dto.Email);

            if (existingUser != null)
                return "Пользователь с таким email уже существует";

            var user = new User
            {
                Name = dto.Name,
                Surname = dto.Surname,
                Email = dto.Email,
                Role = "User"
            };

            user.PasswordHash = _passwordHasher.HashPassword(user, dto.Password);
            await _unitOfWork.Users.AddAsync(user);
            await _unitOfWork.Save();

            return "Регистрация успешна";
        }

        public async Task<LoginResponseDTO?> LoginAsync(LoginDTO dto)
        {
            var allUsers = await _unitOfWork.Users.GetAllAsync();
            var user = allUsers.FirstOrDefault(u => u.Email == dto.Email);
            if (user == null) return null;

            var result = _passwordHasher.VerifyHashedPassword(user, user.PasswordHash, dto.Password);
            if (result == PasswordVerificationResult.Failed)
                return null;

            var claims = new[]
            {
        new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
        new Claim(ClaimTypes.Name, user.Name),
        new Claim(ClaimTypes.Role, user.Role)
    };

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_jwtOptions.SecretKey));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: _jwtOptions.Issuer,
                audience: _jwtOptions.Audience,
                claims: claims,
                expires: DateTime.UtcNow.AddDays(7),
                signingCredentials: creds
            );

            var jwt = new JwtSecurityTokenHandler().WriteToken(token);

            return new LoginResponseDTO
            {
                Token = jwt,
                Name = user.Name,
                Email = user.Email,
                Role = user.Role
            };

        }



    }
}
