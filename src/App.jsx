import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './auth.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Placeholder from './pages/Placeholder.jsx';
import AppLayout from './components/AppLayout.jsx';

function Protected({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

function GuestOnly({ children }) {
  const { user } = useAuth();
  return user ? <Navigate to="/dashboard" replace /> : children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<GuestOnly><Login /></GuestOnly>} />
      <Route path="/register" element={<GuestOnly><Register /></GuestOnly>} />
      <Route element={<Protected><AppLayout /></Protected>}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/products" element={<Placeholder title="Products" icon="bi-box-seam" />} />
        <Route path="/customers" element={<Placeholder title="Customers" icon="bi-people" />} />
        <Route path="/orders" element={<Placeholder title="Orders" icon="bi-bag-check" />} />
        <Route path="/categories" element={<Placeholder title="Categories" icon="bi-tags" />} />
        <Route path="/reports" element={<Placeholder title="Reports" icon="bi-bar-chart-line" />} />
        <Route path="/settings" element={<Placeholder title="Settings" icon="bi-gear" />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
