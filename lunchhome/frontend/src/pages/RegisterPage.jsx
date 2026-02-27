import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'user', address: '', phone: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/auth/register', form);
      setMessage(data.message);
      setTimeout(() => navigate('/login'), 900);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h2>Create account</h2>
      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}
      <input placeholder="Full name" onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      <input placeholder="Email" type="email" onChange={(e) => setForm({ ...form, email: e.target.value })} required />
      <input placeholder="Password" type="password" onChange={(e) => setForm({ ...form, password: e.target.value })} required />
      <select onChange={(e) => setForm({ ...form, role: e.target.value })}>
        <option value="user">User</option>
        <option value="vendor">Vendor</option>
      </select>
      <input placeholder="Address" onChange={(e) => setForm({ ...form, address: e.target.value })} />
      <input placeholder="Phone" onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      <button type="submit" className="btn-primary">Register</button>
    </form>
  );
};

export default RegisterPage;
