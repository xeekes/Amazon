using Amazon.BLL.DTO;

public class OrderDTO
{
    public string FullName { get; set; }
    public string Address { get; set; }
    public string Phone { get; set; }
    public List<OrderItemDTO> Items { get; set; }
    public DateTime OrderDate { get; set; }
    public decimal TotalPrice { get; set; }

}