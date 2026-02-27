import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <Link to="/" className="brand">LunchHome</Link>
      <nav>
        <Link to="/menus">Menus</Link>
        {user?.role === 'user' && <Link to="/orders">My Orders</Link>}
        {user?.role === 'vendor' && <Link to="/vendor">Vendor Console</Link>}
        {user?.role === 'admin' && <Link to="/admin">Admin Panel</Link>}
      </nav>
      <div>
        {user ? (
          <button className="ghost" onClick={logout}>Logout ({user.name})</button>
        ) : (
          <>
            <Link to="/login" className="btn-link">Login</Link>
            <Link to="/register" className="btn-link">Register</Link>
          </>
        )}
      </div>
    </header>
  );
};

export default Navbar;
