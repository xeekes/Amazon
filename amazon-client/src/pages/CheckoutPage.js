// pages/CheckoutPage.jsx
import styles from './CheckoutPage.module.scss';
import { useEffect, useState } from 'react';
import axios from '../api/axios';
import PriceDisplay from '../components/PriceDisplay/PriceDisplay';
import Button from '../components/Button/Button';
import { useNavigate } from 'react-router-dom';
import InputField from '../components/InputField/InputField';
import ModalPopup from '../components/ModalPopup/ModalPopup';
export default function CheckoutPage() {
  const [cart, setCart] = useState([]);
// Добавим недостающие поля
const [formData, setFormData] = useState({
  firstName: '',
  lastName: '',
  email: '',
  country: '',
  state: '',
  city: '',
  postcode: '',
  payment: 'cash',
});

  const navigate = useNavigate();
const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (token) {
      axios.get('/cartitem/user', {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then(res => setCart(res.data))
        .catch(() => setCart([]));
    } else {
      const localCart = JSON.parse(localStorage.getItem('cart')) || [];
      setCart(localCart);
    }
  }, []);

const getTotal = () => {
  return cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
};

  const handleInput = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

const handlePlaceOrder = async () => {
  if (!formData.firstName || !formData.lastName || !formData.city || !formData.postcode) {
    alert("Please fill in all required fields.");
    return;
  }

  try {
    await axios.post('/order/checkout', {}, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    });

    // Очистить корзину и показать модалку
    setCart([]);
    localStorage.removeItem('cart');
    setShowSuccessModal(true);
  } catch (err) {
    console.error(err);
    alert('Failed to place order.');
  }
};


  return (
    <div className={styles.checkoutPage}>
      <div className={`container ${styles.container}`}>
        <div className={styles.left}>
          <div className={styles.group}>
  <h3>Recipient information</h3>
  <div className={styles.row}>
    <InputField type="text" name="firstName" label="First Name" maxLength={1000}  placeholder="First name" value={formData.firstName} onChange={handleInput} />
    <InputField type="text" name="lastName" label="Last Name" maxLength={1000}  placeholder="Last name" value={formData.lastName} onChange={handleInput} />
  </div>
  <InputField type="email" name="email" label="Email" maxLength={1000}  placeholder="Enter your email" value={formData.email} onChange={handleInput} />

          </div>
<div className={styles.group}>
  <h3>Delivery address</h3>
  <div className={styles.row}>
    <InputField placeholder="Country" type="text" maxLength={1000} label="Country" name="state" value={formData.state} onChange={handleInput} />
    <InputField placeholder="State" type="text" maxLength={1000} label="State" name="country" value={formData.country} onChange={handleInput} />
  </div>
  <div className={styles.row}>
 <InputField type="text" name="city" label="City" maxLength={1000} placeholder="Enter city" value={formData.city} onChange={handleInput} />
  <InputField type="text" name="postcode" label="Postcode" maxLength={1000} placeholder="Enter postcode" value={formData.postcode} onChange={handleInput} />
  </div>
 

</div>
<div className={styles.group}>
 <h3>Payment method</h3>
  <div className={styles.paymentMethods}>
    <button
      className={formData.payment === 'cash' ? styles.selected : ''}
      onClick={() => setFormData(prev => ({ ...prev, payment: 'cash' }))}
    >
      Cash
    </button>
    <button
      className={formData.payment === 'card' ? styles.selected : ''}
      onClick={() => setFormData(prev => ({ ...prev, payment: 'card' }))}
    >
      Card
    </button>
  </div>
</div>
 
        </div>


<div className={styles.right}>
  <h2>Summary</h2>
  <ul>
    {cart.map(item => (
      <li key={item.id}>
        <span>{item.productName || item.name}</span>
         <div className={styles.price}>
                              <div className={styles.compound_price}>
                                {item.quantity} x
                                <PriceDisplay fontSize1={.875}  fontSize2={.5} color={"#818DA0"}    price={item.price} />
                            </div>
                            <PriceDisplay fontSize1={1.125} fontSize2={.75} color={"#0e2042"} price={item.price * item.quantity} />
                         

          </div>
      </li>
    ))}
  </ul>
  
  <div className={styles.total}>
    <h3>Total:</h3>
    <PriceDisplay fontSize1={2.5}  fontSize2={1.25} color={"#818DA0"}    price={getTotal()} />
  </div>
  <Button variant="primary" onClick={handlePlaceOrder}>Place order</Button>
  <Button variant="secondary" onClick={() => navigate(-1)}>Cancel</Button>
  <p className={styles.terms}>By clicking “Place order”, you agree with <a href="#">terms and conditions</a>.</p>
</div>

      </div>
{showSuccessModal && (
  <ModalPopup
    title="Success"
    text="Your order was placed successfully!"
    buttons={[
      {
        text: "To main page",
        type: "primary",
        onClick: () => {
          setShowSuccessModal(false);
          navigate('/');
        },
      }
    ]}
    onClose={() => {
      setShowSuccessModal(false);
      navigate('/');
    }}
  />
)}

    </div>
  );
}
