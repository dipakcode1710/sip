import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import RoleRoute from './components/RoleRoute';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import MenuListPage from './pages/MenuListPage';
import OrdersPage from './pages/OrdersPage';
import VendorPage from './pages/VendorPage';
import AdminPage from './pages/AdminPage';

const App = () => (
  <>
    <Navbar />
    <main className="container">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/menus" element={<MenuListPage />} />
        <Route
          path="/orders"
          element={
            <RoleRoute role="user">
              <OrdersPage />
            </RoleRoute>
          }
        />
        <Route
          path="/vendor"
          element={
            <RoleRoute role="vendor">
              <VendorPage />
            </RoleRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <RoleRoute role="admin">
              <AdminPage />
            </RoleRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
  </>
);

export default App;
