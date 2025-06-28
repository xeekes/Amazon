using System.Collections.Generic;
using System.Threading.Tasks;
using Amazon.BLL.DTO;
using Amazon.BLL.Interfaces;
using Amazon.DAL.Interfaces;
using AutoMapper;

namespace Amazon.BLL.Services
{
    public class SellerService : ISellerService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;

        public SellerService(IUnitOfWork unitOfWork, IMapper mapper)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
        }

        public async Task<IEnumerable<SellerDTO>> GetAllAsync()
        {
            var items = await _unitOfWork.Sellers.GetAllAsync();
            return _mapper.Map<IEnumerable<SellerDTO>>(items);
        }

        public async Task<SellerDTO> GetByIdAsync(int id)
        {
            var item = await _unitOfWork.Sellers.GetByIdAsync(id);
            return _mapper.Map<SellerDTO>(item);
        }

        public async Task AddAsync(SellerDTO dto)
        {
            var entity = _mapper.Map<Seller>(dto);
            await _unitOfWork.Sellers.AddAsync(entity);
            await _unitOfWork.Save();
        }

        public async Task UpdateAsync(SellerDTO dto)
        {
            var entity = _mapper.Map<Seller>(dto);
            _unitOfWork.Sellers.Update(entity);
            await _unitOfWork.Save();
        }

        public async Task DeleteAsync(int id)
        {
            await _unitOfWork.Sellers.DeleteAsync(id);
            await _unitOfWork.Save();
        }
    }
}