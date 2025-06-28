import { useEffect, useState } from 'react';
import axios from '../api/axios';

export default function ProfilePage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios.get('/user/profile')
      .then(res => setUser(res.data))
      .catch(() => {});
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    window.location.href = '/';
  };

  if (!user) return <p>Загрузка...</p>;

  return (
    <div>
      <h2>Профиль</h2>
      <p>Имя: {user.name}</p>
      <p>Email: {user.email}</p>
      <button onClick={logout}>Выйти</button>
    </div>
  );
}