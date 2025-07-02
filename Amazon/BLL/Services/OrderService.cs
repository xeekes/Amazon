using System.Collections.Generic;
using System.Threading.Tasks;
using Amazon.BLL.DTO;
using Amazon.BLL.Interfaces;
using Amazon.DAL.Contexts;
using Amazon.DAL.Interfaces;
using AutoMapper;
using Microsoft.EntityFrameworkCore;

namespace Amazon.BLL.Services
{
    public class OrderService : IOrderService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly AmazonContext _context;

        public OrderService(IUnitOfWork unitOfWork, IMapper mapper, AmazonContext context)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _context = context;
        }


        public async Task<IEnumerable<OrderDTO>> GetAllAsync()
        {
            var items = await _unitOfWork.Orders.GetAllAsync();
            return _mapper.Map<IEnumerable<OrderDTO>>(items);
        }

        public async Task<OrderDTO> GetByIdAsync(int id)
        {
            var item = await _unitOfWork.Orders.GetByIdAsync(id);
            return _mapper.Map<OrderDTO>(item);
        }

        public async Task<int> CreateOrderAsync(int userId)
        {
            var cartItems = await _context.CartItems
                .Include(c => c.Product)
                .Where(c => c.UserId == userId)
                .ToListAsync();

            if (!cartItems.Any())
                throw new Exception("Cart is empty");

            var orderItems = cartItems.Select(ci => new OrderItem
            {
                ProductId = ci.ProductId,
                Quantity = ci.Quantity,
                Price = ci.Product.Price
            }).ToList();

            var totalPrice = orderItems.Sum(item => item.Price * item.Quantity);

            var order = new Order
            {
                UserId = userId,
                OrderDate = DateTime.UtcNow,
                Items = orderItems,
                TotalPrice = totalPrice
            };

            _context.Orders.Add(order);
            _context.CartItems.RemoveRange(cartItems);

            await _context.SaveChangesAsync();

            return order.Id;
        }

        public async Task<IEnumerable<OrderDTO>> GetByUserIdAsync(int userId)
        {
            var orders = await _context.Orders
                .Include(o => o.Items)
                .ThenInclude(i => i.Product)
                .Where(o => o.UserId == userId)
                .ToListAsync();

            return orders.Select(o => new OrderDTO
            {
                OrderDate = o.OrderDate,
                TotalPrice = o.TotalPrice,
                Items = o.Items.Select(i => new OrderItemDTO
                {
                    ProductId = i.ProductId,
                    ProductName = i.Product.Name,
                    Price = i.Price,
                    Quantity = i.Quantity,
                    ImageUrl = i.Product.ImageUrl // ?? добавлено
                }).ToList()
            });
        }


        public async Task UpdateAsync(OrderDTO dto)
        {
            var entity = _mapper.Map<Order>(dto);
            _unitOfWork.Orders.Update(entity);
            await _unitOfWork.Save();
        }

        public async Task DeleteAsync(int id)
        {
            await _unitOfWork.Orders.DeleteAsync(id);
            await _unitOfWork.Save();
        }
    }
}