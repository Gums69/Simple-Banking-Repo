import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import AuthContext, { AuthProvider } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import ForgotPassword from './pages/ForgotPassword';
import Navbar from './components/Navbar';
import { LanguageProvider } from './context/LanguageContext';

// Private Route Component
const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useContext(AuthContext);

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  return isAuthenticated ? children : <Navigate to="/login" />;
};

const Layout = () => {
  const location = useLocation();
  const hideNavbarPaths = ['/'];

  return (
    <div className="min-h-screen flex flex-col">
      {!hideNavbarPaths.includes(location.pathname) && <Navbar />}
      <div className="flex-grow">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/dashboard" element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          } />
          <Route path="/admin" element={
            <PrivateRoute>
              <AdminDashboard />
            </PrivateRoute>
          } />
          <Route path="/" element={<LandingPage />} />
        </Routes>
      </div>
    </div>
  );
};

function App() {
  return (
    <LanguageProvider>
      <Router>
        <AuthProvider>
          <Layout />
        </AuthProvider>
      </Router>
    </LanguageProvider>
  );
}

export default App;
