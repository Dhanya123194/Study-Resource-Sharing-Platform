import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const { signup } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', department: '' });
  const [err, setErr] = useState('');
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setErr('');
    try { await signup(form); nav('/'); }
    catch (e) { setErr(e.response?.data?.msg || 'Signup failed'); }
  };
  return (
    <div className="auth-card">
      <h3 className="mb-4 text-center">Create your account</h3>
      {err && <div className="alert alert-danger">{err}</div>}
      <form onSubmit={submit}>
        <input className="form-control mb-3" name="name" placeholder="Full name" value={form.name} onChange={update} required />
        <input className="form-control mb-3" name="email" type="email" placeholder="Email" value={form.email} onChange={update} required />
        <input className="form-control mb-3" name="department" placeholder="Department (optional)" value={form.department} onChange={update} />
        <input className="form-control mb-3" name="password" type="password" placeholder="Password" value={form.password} onChange={update} required />
        <button className="btn btn-primary w-100">Sign up</button>
      </form>
      <p className="text-center mt-3 small">Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}
