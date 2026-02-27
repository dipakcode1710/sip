import { useEffect, useState } from 'react';
import api from '../api/client';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get('/orders/my').then((res) => setOrders(res.data));
  }, []);

  return (
    <section>
      <h2>Order History</h2>
      <div className="cards">
        {orders.map((order) => (
          <article className="card" key={order._id}>
            <h3>{order.vendor?.name}</h3>
            <p>Status: {order.orderStatus}</p>
            <p>Payment: {order.paymentStatus}</p>
            <strong>Total: ₹{order.totalAmount}</strong>
          </article>
        ))}
      </div>
    </section>
  );
};

export default OrdersPage;
