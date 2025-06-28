using System.Collections.Generic;
using System.Threading.Tasks;
using Amazon.BLL.DTO;
using Amazon.BLL.Interfaces;
using Amazon.DAL.Interfaces;
using AutoMapper;

namespace Amazon.BLL.Services
{
    public class OrderItemService : IOrderItemService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;

        public OrderItemService(IUnitOfWork unitOfWork, IMapper mapper)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
        }

        public async Task<IEnumerable<OrderItemDTO>> GetAllAsync()
        {
            var items = await _unitOfWork.OrderItems.GetAllAsync();
            return _mapper.Map<IEnumerable<OrderItemDTO>>(items);
        }

        public async Task<OrderItemDTO> GetByIdAsync(int id)
        {
            var item = await _unitOfWork.OrderItems.GetByIdAsync(id);
            return _mapper.Map<OrderItemDTO>(item);
        }

        public async Task AddAsync(OrderItemDTO dto)
        {
            var entity = _mapper.Map<OrderItem>(dto);
            await _unitOfWork.OrderItems.AddAsync(entity);
            await _unitOfWork.Save();
        }

        public async Task UpdateAsync(OrderItemDTO dto)
        {
            var entity = _mapper.Map<OrderItem>(dto);
            _unitOfWork.OrderItems.Update(entity);
            await _unitOfWork.Save();
        }

        public async Task DeleteAsync(int id)
        {
            await _unitOfWork.OrderItems.DeleteAsync(id);
            await _unitOfWork.Save();
        }
    }
}