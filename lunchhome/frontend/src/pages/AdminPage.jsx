import { useEffect, useState } from 'react';
import api from '../api/client';

const AdminPage = () => {
  const [pending, setPending] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);

  const load = async () => {
    const [p, u, o] = await Promise.all([
      api.get('/admin/vendors/pending'),
      api.get('/admin/users'),
      api.get('/orders/admin/all')
    ]);
    setPending(p.data);
    setUsers(u.data);
    setOrders(o.data);
  };

  useEffect(() => {
    load();
  }, []);

  const approve = async (id) => {
    await api.patch(`/admin/vendors/${id}/approve`);
    load();
  };

  const toggleBlock = async (id, blocked) => {
    await api.patch(`/admin/vendors/${id}/block`, { blocked });
    load();
  };

  return (
    <section>
      <h2>Admin Panel</h2>
      <h3>Pending Vendors</h3>
      <div className="cards">
        {pending.map((v) => (
          <article className="card" key={v._id}>
            <h4>{v.name}</h4>
            <p>{v.email}</p>
            <button className="btn-primary" onClick={() => approve(v._id)}>Approve</button>
          </article>
        ))}
      </div>

      <h3>All Users/Vendors</h3>
      <div className="cards">
        {users.map((u) => (
          <article className="card" key={u._id}>
            <h4>{u.name}</h4>
            <p>{u.email} ({u.role})</p>
            {u.role === 'vendor' && (
              <button className="ghost" onClick={() => toggleBlock(u._id, !u.isBlocked)}>
                {u.isBlocked ? 'Unblock' : 'Block'} Vendor
              </button>
            )}
          </article>
        ))}
      </div>

      <h3>All Orders</h3>
      <div className="cards">
        {orders.map((o) => (
          <article className="card" key={o._id}>
            <h4>{o.user?.name} → {o.vendor?.name}</h4>
            <p>Status: {o.orderStatus}</p>
            <strong>₹{o.totalAmount}</strong>
          </article>
        ))}
      </div>
    </section>
  );
};

export default AdminPage;
