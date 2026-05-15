import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Upload from './pages/Upload';
import ResourceDetail from './pages/ResourceDetail';
import Admin from './pages/Admin';
import { useAuth } from './context/AuthContext';

const Protected = ({ children, admin }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="text-center mt-5">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (admin && user.role !== 'admin') return <Navigate to="/" />;
  return children;
};

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/resource/:id" element={<ResourceDetail />} />
        <Route path="/upload" element={<Protected><Upload /></Protected>} />
        <Route path="/admin" element={<Protected admin><Admin /></Protected>} />
      </Routes>
    </>
  );
}
