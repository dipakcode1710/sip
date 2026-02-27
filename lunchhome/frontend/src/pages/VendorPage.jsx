import { useEffect, useState } from 'react';
import api from '../api/client';

const VendorPage = () => {
  const [menus, setMenus] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', date: '', price: '' });

  const load = async () => {
    const [m, o] = await Promise.all([api.get('/menus/vendor/my'), api.get('/orders/vendor')]);
    setMenus(m.data);
    setOrders(o.data);
  };

  useEffect(() => {
    load();
  }, []);

  const submitMenu = async (e) => {
    e.preventDefault();
    await api.post('/menus', form);
    setForm({ title: '', description: '', date: '', price: '' });
    load();
  };

  const updateStatus = async (id, orderStatus) => {
    await api.patch(`/orders/vendor/${id}/status`, { orderStatus });
    load();
  };

  const removeMenu = async (id) => {
    await api.delete(`/menus/${id}`);
    load();
  };

  return (
    <div className="grid-two">
      <section>
        <h2>Manage Daily Menu</h2>
        <form className="card form" onSubmit={submitMenu}>
          <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
          <input type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
          <button className="btn-primary" type="submit">Add Menu</button>
        </form>

        <div className="cards">
          {menus.map((m) => (
            <article className="card" key={m._id}>
              <h3>{m.title}</h3>
              <p>{m.description}</p>
              <strong>₹{m.price}</strong>
              <button onClick={() => removeMenu(m._id)} className="ghost">Delete</button>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2>Orders Received</h2>
        <div className="cards">
          {orders.map((o) => (
            <article className="card" key={o._id}>
              <h3>{o.user?.name}</h3>
              <p>{o.deliveryAddress}</p>
              <p>Current: {o.orderStatus}</p>
              <select onChange={(e) => updateStatus(o._id, e.target.value)} defaultValue={o.orderStatus}>
                <option>Preparing</option>
                <option>Out for delivery</option>
                <option>Delivered</option>
              </select>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default VendorPage;
