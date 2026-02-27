import { Link } from 'react-router-dom';

const HomePage = () => (
  <section className="hero">
    <h1>Fresh Lunch Boxes, Delivered Daily</h1>
    <p>Browse nearby messes/hotels, order in minutes, and track delivery status live.</p>
    <div className="hero-actions">
      <Link to="/menus" className="btn-primary">Explore Menus</Link>
      <Link to="/register" className="btn-secondary">Join LunchHome</Link>
    </div>
  </section>
);

export default HomePage;
