import { useAuth } from "../context/AuthContext";
import styles from './AccountPage.module.scss';
import avatar from "../images/avatar-placeholder.webp";
import axios from '../api/axios';
import { useState, useEffect } from "react";
import ModalPopup from "../components/ModalPopup/ModalPopup";
import Button from "../components/Button/Button";
import PriceDisplay from "../components/PriceDisplay/PriceDisplay";
import Menu from "../iconComponents/Menu";
import Plus from "../iconComponents/Plus";
import { useNavigate } from 'react-router-dom';

export default function AccountPage() {
  const { logout } = useAuth();
const [isSidebarOpen, setIsSidebarOpen] = useState(false);
const navigate = useNavigate();

  const [openModal, setOpenModal] = useState(null); // 'name' | 'email' | 'password'
  const [selectedSection, setSelectedSection] = useState("settings");
const { user, setUser } = useAuth();

  const [editField, setEditField] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    email: '',
    password: '',
    currentPassword: '',
    repeatPassword: ''
  });
const [orders, setOrders] = useState([]);
const [selectedOrder, setSelectedOrder] = useState(null);

useEffect(() => {
  const fetchOrders = async () => {
    try {
      const res = await axios.get('/order/user');
      setOrders(res.data);
    } catch (err) {
      console.error('Failed to fetch orders', err);
    }
  };

  if (selectedSection === "orders") {
    fetchOrders();
  }
}, [selectedSection]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('photo', file);

    try {
      await axios.put('/user/account/photo', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      const updated = await axios.get("/user/account");
      setUser(updated.data);
      setOpenModal(null);
    } catch (err) {
      alert('Failed to upload photo');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {};

      if (editField === 'name') {
        payload.name = formData.name;
        payload.surname = formData.surname;
      } else if (editField === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
          alert("Invalid email format");
          return;
        }
        payload.email = formData.email;
      } else if (editField === 'password') {
        if (formData.password !== formData.repeatPassword) {
          alert("Passwords do not match");
          return;
        }
        payload.currentPassword = formData.currentPassword;
        payload.password = formData.password;
      }

      await axios.put("/user", payload); // <== верный путь

      const updated = await axios.get("/user/account");
      setUser(updated.data);
      setEditField(null);
      setFormData({
        name: '',
        surname: '',
        email: '',
        password: '',
        currentPassword: '',
        repeatPassword: ''
      });
      setOpenModal(null);
    } catch (err) {
      alert("Failed to update.");
    }
  };
const handleMenuClick = (section) => {
  setSelectedSection(section);
  setIsSidebarOpen(false); // Закрываем сайдбар
};

  const deleteAccount = async () => {
    if (!window.confirm("Are you sure you want to delete your account?")) return;
    try {
      await axios.delete(`/user/${id}`);

      localStorage.removeItem('token');
      window.location.href = '/';
    } catch (err) {
      alert("Failed to delete account.");
    }
  };
console.log(user);

  if (!user) return <p>Loading...</p>;
  const { id } = user;
  return (
    <section className={styles.accountPage}>
      <div className={`container ${styles.container}`}>
        <button
  className={styles.burger}
  onClick={() => setIsSidebarOpen(prev => !prev)}
>
  <Menu></Menu>
</button>

        <div className={`${styles.sidebar} ${isSidebarOpen ? styles.active : ''}`}>

          <div className={styles.profile}>
            <img
              src={user.avatar || avatar}
              alt="avatar"
              className={styles.avatar}
            />
            <div>
              <h3 className={styles.name}>
                {user.name} {user.surname}
              </h3>
              <span className={styles.role}>Customer</span>
            </div>
          </div>
          <ul className={styles.menu}>
            <li
  onClick={() => handleMenuClick("orders")}
  className={selectedSection === "orders" ? styles.active : ""}
>
  My orders
</li>
<li
  onClick={() => handleMenuClick("wishlist")}
  className={selectedSection === "wishlist" ? styles.active : ""}
>
  Wishlist
</li>
<li
  onClick={() => handleMenuClick("settings")}
  className={selectedSection === "settings" ? styles.active : ""}
>
  Account settings
</li>

          </ul>
        </div>

        <div className={`${styles.sectionContent} ${styles.settings}`}>
{selectedSection === "settings" && (
  <div className={styles.settings}>
    <h2>Account settings</h2>
    <div className={styles.sectionList}>

      <div className={styles.sectionRow}>
        <div className={styles.sectionLeft}>
          
          <p>Profile photo</p>
          <span>Change your profile picture.</span>
        </div>
        <Button variant="secondary" onClick={() => setOpenModal('photo')}>Change photo</Button>
      </div>

      <div className={styles.sectionRow}>
        <div className={styles.sectionLeft}>
          <p>First name and last name</p>
          <span>Update your first and last name.</span>
        </div>
        <div className={styles.sectionRight}>
          <span className={styles.value}>{user.name} {user.surname}</span>
          <Button onClick={() => { setEditField('name'); setOpenModal('name'); }} variant="secondary">Change name</Button>
        </div>
      </div>

      <div className={styles.sectionRow}>
        <div className={styles.sectionLeft}>
          <p>Email</p>
          <span>Update your email address.</span>
        </div>
        <div className={styles.sectionRight}>
          <span className={styles.value}>{user.email}</span>
          <Button onClick={() => { setEditField('email'); setOpenModal('email'); }} variant="secondary">Change email</Button>
        </div>
      </div>

      <div className={styles.sectionRow}>
        <div className={styles.sectionLeft}>
          <p>Password</p>
          <span>Change your password.</span>
        </div>
        <div className={styles.sectionRight}>
          <span className={styles.value}>***************</span>
          <Button onClick={() => { setEditField('password'); setOpenModal('password'); }} variant="secondary">Change password</Button>
        </div>
      </div>

      <div className={styles.sectionRow}>
        <div className={styles.sectionLeft}>
          <p>Log out</p>
          <span>Ends current session.</span>
        </div>
        <Button variant="secondary" onClick={() => setOpenModal('logout')}>Log out</Button>
      </div>

      <div className={`${styles.sectionRow} ${styles.delete}`}>
        <div className={styles.sectionLeft}>
          <p>Delete account</p>
          <span>This action is irreversible.</span>
        </div>
        <Button variant="destructive" onClick={() => setOpenModal('delete')}>Delete</Button>
      </div>

    </div>
  </div>
)}


{selectedSection === "orders" && (
  <div>
    <h2>My orders</h2>
<div className={styles.sectionList}>
  {orders.length === 0 ? (
    <p>You have no orders yet.</p>
  ) : (
    orders.map((order, index) => (
      <div key={index} className={styles.sectionRow}>
        <div className={styles.sectionLeft}>
          <p>
            Order #{order.id}{" "}
            <span className={styles[`status_${order.status?.toLowerCase() || 'ordered'}`]}>
              {order.status || 'Ordered'}
            </span>
          </p>
          <span>Ordered on {new Date(order.orderDate).toLocaleDateString()}</span>
        </div>
        <div className={`${styles.sectionRight} ${styles.orderRight}`}>
          <span className={styles.value}>
            Ordered {order.items.length} item{order.items.length > 1 ? 's' : ''}
          </span>
          <div className={styles.priceButton}>
              <PriceDisplay
                fontSize1={1.5}
                fontSize2={1}
                color={"#818DA0"}
                price={Number(order.totalPrice)}
              />

              <Button variant="secondary" onClick={() => setSelectedOrder(order)}>Details</Button>
          </div>
       
        </div>
      </div>
    ))
  )}
</div>

  </div>
)}


          {selectedSection === "wishlist" && (
            <div className={styles.sectionContent}>
              <h2>Wishlist</h2>
              <p>Coming soon...</p>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {openModal === 'photo' && (
        <ModalPopup
          title="Change profile photo"
          onClose={() => setOpenModal(null)}
        >
          <div className={styles.form}>
            <label>
              Upload new photo
              <input type="file" accept="image/*" onChange={handlePhotoUpload} />
            </label>
          </div>
        </ModalPopup>
      )}

      {openModal === 'name' && (
        <ModalPopup title="Change name" onClose={() => setOpenModal(null)}>
          <form onSubmit={handleSubmit} className={styles.form}>
            <label>
              First name
              <input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
            </label>
            <label>
              Last name
              <input type="text" name="surname" value={formData.surname} onChange={handleInputChange} required />
            </label>
            <div className={styles.modalActions}>
              <Button type="button" onClick={() => setOpenModal(null)} variant="secondary">Cancel</Button>
              <Button type="submit">Confirm</Button>
            </div>
          </form>
        </ModalPopup>
      )}

      {openModal === 'email' && (
        <ModalPopup title="Change email" onClose={() => setOpenModal(null)}>
          <form onSubmit={handleSubmit} className={styles.form}>
            <label>
              New email
              <input type="email" name="email" value={formData.email} onChange={handleInputChange} required />
            </label>
            <div className={styles.modalActions}>
              <Button type="button" onClick={() => setOpenModal(null)} variant="secondary">Cancel</Button>
              <Button type="submit">Confirm</Button>
            </div>
          </form>
        </ModalPopup>
      )}

      {openModal === 'password' && (
        <ModalPopup title="Change password" onClose={() => setOpenModal(null)}>
          <form onSubmit={handleSubmit} className={styles.form}>
            <label>
              Current password
              <input type="password" name="currentPassword" value={formData.currentPassword} onChange={handleInputChange} required />
            </label>
            <label>
              New password
              <input type="password" name="password" value={formData.password} onChange={handleInputChange} required />
            </label>
            <label>
              Repeat new password
              <input type="password" name="repeatPassword" value={formData.repeatPassword} onChange={handleInputChange} required />
            </label>
            <div className={styles.modalActions}>
              <Button type="button" onClick={() => setOpenModal(null)} variant="secondary">Cancel</Button>
              <Button type="submit">Confirm</Button>
            </div>
          </form>
        </ModalPopup>
      )}

{openModal === 'logout' && (
  <ModalPopup
    title="Confirm log out"
    text="Are you sure you want to log out?"
    onClose={() => setOpenModal(null)}
    buttons={[
      { text: "Cancel", type: "secondary", onClick: () => setOpenModal(null) },
      {
        text: "Log out",
        type: "destructive",
        onClick: () => {
          setOpenModal(null);
          logout();
          navigate('/'); // 👈 добавлено
        }
      }
    ]}
  />
)}


      {openModal === 'delete' && (
        <ModalPopup
          title="Delete account"
          text="This action is irreversible. Are you sure?"
          onClose={() => setOpenModal(null)}
          buttons={[
            { text: "Cancel", type: "secondary", onClick: () => setOpenModal(null) },
            { text: "Delete", type: "destructive", onClick: () => { setOpenModal(null); deleteAccount(); } }
          ]}
        />
      )}
{selectedOrder && (
  <div className={styles.overlay} onClick={() => setSelectedOrder(null)}>
    <div className={styles.modal} onClick={(e) => e.stopPropagation()}>

      {/* Верхняя панель */}
      <div className={styles.top_row}>
        <div>
          <h2>Order #{selectedOrder.id}</h2>
          <span className={styles[`status_${selectedOrder.status?.toLowerCase() || 'ordered'}`]}>
            {selectedOrder.status || 'Ordered'}
          </span>
        </div>
        <button className={styles.closeBtn} onClick={() => setSelectedOrder(null)}><Plus></Plus></button>
      </div>

      {/* Список товаров */}
      <div className={styles.cartList}>
        {selectedOrder.items.map((item, idx) => (
          
          <div key={idx} className={styles.cartItem}>
            {console.log(item)
            }
            <img src={item.imageUrl || "/placeholder.jpg"} alt={item.productName} />
            <div className={styles.details}>
              <div className={styles.top}>
                <div>
                  <h4>{item.productName}</h4>
                  <p>Color: Blue, Size: S</p> {/* Можно заменить реальными данными */}
                </div>
                <div className={styles.price}>
                                 <div className={styles.compound_price}>
                                {item.quantity} x
                                <PriceDisplay fontSize1={1}  fontSize2={.75} color={"#818DA0"}    price={item.price} />
                            </div> 
                            <PriceDisplay fontSize1={1.5} fontSize2={.75} color={"#0e2042"} price={item.price * item.quantity} />
                     

                        </div>
  
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Сумма */}
      <div className={styles.total}>
        <p><strong>Total:</strong></p>
        <div className={styles.checkout}>
          <PriceDisplay fontSize1={2}  fontSize2={1.25} color={"#0e2042"}    price={selectedOrder.totalPrice} ></PriceDisplay>
        </div>
      </div>

      {/* Доп. информация */}
      <div className={styles.additionalInfo}>
        <h4>Additional information</h4>
        <p><strong>Recipient’s name:</strong> {user.name} {user.surname}</p>
        <p><strong>Address:</strong> {selectedOrder.address || '—'}</p>
        <p><strong>Payment type:</strong> Cash</p>
        <p><strong>Ordered on:</strong> {new Date(selectedOrder.orderDate).toLocaleDateString()}</p>
      </div>

    </div>
  </div>
)}


    </section>
  );
}
