import { useEffect, useState } from 'react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

const MenuListPage = () => {
  const [menus, setMenus] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [cart, setCart] = useState([]);
  const [notice, setNotice] = useState('');
  const { user } = useAuth();

  const load = async () => {
    const [menuRes, vendorRes] = await Promise.all([api.get('/menus'), api.get('/menus/vendors')]);
    setMenus(menuRes.data);
    setVendors(vendorRes.data);
  };

  useEffect(() => {
    load();
  }, []);

  const addToCart = (menu) => {
    const existing = cart.find((x) => x.menuId === menu._id);
    if (existing) {
      setCart(cart.map((item) => (item.menuId === menu._id ? { ...item, quantity: item.quantity + 1 } : item)));
    } else {
      setCart([...cart, { menuId: menu._id, title: menu.title, quantity: 1 }]);
    }
  };

  const placeOrder = async () => {
    if (!user || user.role !== 'user') {
      setNotice('Login as user to order');
      return;
    }
    if (!cart.length) return;

    try {
      await api.post('/orders', {
        items: cart,
        deliveryAddress: user.address || 'Default address',
        paymentMethod: 'dummy-online'
      });
      setNotice('Order placed successfully (dummy payment marked paid).');
      setCart([]);
    } catch (err) {
      setNotice(err.response?.data?.message || 'Unable to place order');
    }
  };

  return (
    <div className="grid-two">
      <section>
        <h2>Vendors</h2>
        <div className="cards">
          {vendors.map((v) => (
            <article className="card" key={v.vendorId}>
              <h3>{v.name}</h3>
              <p>{v.address}</p>
              <small>₹{v.minPrice} - ₹{v.maxPrice} | Rating: {v.avgRating}</small>
            </article>
          ))}
        </div>

        <h2>Today Menu</h2>
        <div className="cards">
          {menus.map((menu) => (
            <article className="card" key={menu._id}>
              <h3>{menu.title}</h3>
              <p>{menu.description}</p>
              <p>Vendor: {menu.vendor?.name}</p>
              <strong>₹{menu.price}</strong>
              <button className="btn-primary" onClick={() => addToCart(menu)}>Add to cart</button>
            </article>
          ))}
        </div>
      </section>
      <aside className="card sticky">
        <h2>Cart</h2>
        {notice && <p className="success">{notice}</p>}
        {!cart.length ? <p>No items</p> : cart.map((item) => <p key={item.menuId}>{item.title} x {item.quantity}</p>)}
        <button className="btn-primary" onClick={placeOrder}>Place Order</button>
      </aside>
    </div>
  );
};

export default MenuListPage;
