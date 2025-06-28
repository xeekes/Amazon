using System.Collections.Generic;
using System.Threading.Tasks;
using Amazon.BLL.DTO;
using Amazon.BLL.Interfaces;
using Amazon.DAL.Interfaces;
using Amazon.DAL.Entities;
using AutoMapper;
using Microsoft.EntityFrameworkCore;
using Amazon.DAL.Contexts;
using System.Linq;

namespace Amazon.BLL.Services
{
    public class CartItemService : ICartItemService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly AmazonContext _context;

        public CartItemService(IUnitOfWork unitOfWork, IMapper mapper, AmazonContext context)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _context = context;
        }

        public async Task<IEnumerable<CartItemDTO>> GetAllAsync()
        {
            var items = await _unitOfWork.CartItems.GetAllAsync();
            return _mapper.Map<IEnumerable<CartItemDTO>>(items);
        }

        public async Task<CartItemDTO> GetByIdAsync(int id)
        {
            var item = await _unitOfWork.CartItems.GetByIdAsync(id);
            return _mapper.Map<CartItemDTO>(item);
        }

        public async Task AddAsync(CartItemDTO dto)
        {
            var product = await _unitOfWork.Products.GetByIdAsync(dto.ProductId);
            if (product == null)
                throw new Exception("Product not found");

            var entity = new CartItem
            {
                ProductId = dto.ProductId,
                Quantity = dto.Quantity,
                UserId = dto.UserId
            };

            await _unitOfWork.CartItems.AddAsync(entity);
            await _unitOfWork.Save();
        }



        public async Task UpdateAsync(CartItemDTO dto)
        {
            var entity = await _unitOfWork.CartItems.GetByIdAsync(dto.Id);
            if (entity == null)
                throw new Exception("Cart item not found");

            entity.Quantity = dto.Quantity;

            _unitOfWork.CartItems.Update(entity);
            await _unitOfWork.Save();
        }


        public async Task DeleteAsync(int id)
        {
            await _unitOfWork.CartItems.DeleteAsync(id);
            await _unitOfWork.Save();
        }

        public async Task<IEnumerable<CartItemDTO>> GetByUserIdAsync(int userId)
        {
            var items = await _context.CartItems
                .Include(c => c.Product)
                .Where(c => c.UserId == userId)
                .ToListAsync();

            var result = items.Select(c => new CartItemDTO
            {
                Id = c.Id,
                ProductId = c.ProductId,
                Quantity = c.Quantity,
                ProductName = c.Product.Name,
                Price = c.Product.Price,
                ImageUrl = c.Product.ImageUrl
            });


            return result;
        }
        public async Task MergeLocalCartAsync(int userId, List<MergeCartItemDTO> localCart)
        {
            foreach (var item in localCart)
            {
                var existing = (await _unitOfWork.CartItems.FindAsync(c =>
                    c.UserId == userId && c.ProductId == item.ProductId)).FirstOrDefault();

                if (existing != null)
                {
                    existing.Quantity += item.Quantity;
                    _unitOfWork.CartItems.Update(existing);
                }
                else
                {
                    var newItem = new CartItem
                    {
                        ProductId = item.ProductId,
                        Quantity = item.Quantity,
                        UserId = userId
                    };

                    await _unitOfWork.CartItems.AddAsync(newItem);
                }
            }

            await _unitOfWork.Save();
        }


    }
}
