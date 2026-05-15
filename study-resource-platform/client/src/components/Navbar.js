import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container">
        <Link className="navbar-brand text-primary" to="/">📚 StudyShare</Link>
        <div className="ms-auto d-flex align-items-center gap-2">
          <Link className="btn btn-link text-dark" to="/">Browse</Link>
          {user && <Link className="btn btn-link text-dark" to="/upload">Upload</Link>}
          {user?.role === 'admin' && <Link className="btn btn-link text-dark" to="/admin">Admin</Link>}
          {user ? (
            <>
              <span className="text-muted small">Hi, {user.name}</span>
              <button className="btn btn-outline-primary btn-sm" onClick={() => { logout(); nav('/'); }}>Logout</button>
            </>
          ) : (
            <>
              <Link className="btn btn-outline-primary btn-sm" to="/login">Login</Link>
              <Link className="btn btn-primary btn-sm" to="/signup">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
