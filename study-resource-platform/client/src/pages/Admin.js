import { useEffect, useState } from 'react';
import api from '../utils/api';
import ResourceCard from '../components/ResourceCard';

export default function Admin() {
  const [stats, setStats] = useState({ users: 0, resources: 0 });
  const [users, setUsers] = useState([]);
  const [resources, setResources] = useState([]);

  const load = async () => {
    const [s, u, r] = await Promise.all([
      api.get('/admin/stats'), api.get('/admin/users'), api.get('/resources')
    ]);
    setStats(s.data); setUsers(u.data); setResources(r.data);
  };
  useEffect(() => { load(); }, []);

  const delResource = async id => {
    if (!window.confirm('Delete?')) return;
    await api.delete(`/resources/${id}`); load();
  };
  const delUser = async id => {
    if (!window.confirm('Delete user?')) return;
    await api.delete(`/admin/users/${id}`); load();
  };

  return (
    <div className="container py-4">
      <h3 className="mb-4">Admin Dashboard</h3>
      <div className="row g-3 mb-4">
        <div className="col-md-6"><div className="card p-3 border-0 shadow-sm"><h6 className="text-muted">Total Users</h6><h2>{stats.users}</h2></div></div>
        <div className="col-md-6"><div className="card p-3 border-0 shadow-sm"><h6 className="text-muted">Total Resources</h6><h2>{stats.resources}</h2></div></div>
      </div>

      <h5 className="mt-4">Users</h5>
      <div className="card border-0 shadow-sm mb-4">
        <table className="table mb-0">
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th></th></tr></thead>
          <tbody>
            {users.map(u => (
              <tr key={u._id}>
                <td>{u.name}</td><td>{u.email}</td><td>{u.role}</td>
                <td><button className="btn btn-sm btn-outline-danger" onClick={() => delUser(u._id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h5>All Resources</h5>
      <div className="row g-3">
        {resources.map(r => (
          <div className="col-md-6 col-lg-4" key={r._id}>
            <ResourceCard r={r} onDelete={delResource} canDelete={true} />
          </div>
        ))}
      </div>
    </div>
  );
}
