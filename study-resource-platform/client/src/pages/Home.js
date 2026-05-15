import { useEffect, useState } from 'react';
import api from '../utils/api';
import ResourceCard from '../components/ResourceCard';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [q, setQ] = useState('');
  const [subject, setSubject] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const params = {};
    if (q) params.q = q;
    if (subject) params.subject = subject;
    const { data } = await api.get('/resources', { params });
    setItems(data); setLoading(false);
  };

  useEffect(() => { api.get('/resources/subjects').then(r => setSubjects(r.data)); }, []);
  useEffect(() => { load(); /* eslint-disable-next-line */ }, [subject]);

  const remove = async (id) => {
    if (!window.confirm('Delete this resource?')) return;
    await api.delete(`/resources/${id}`); load();
  };

  return (
    <>
      <div className="hero text-center">
        <h1>Share Knowledge. Learn Together.</h1>
        <p className="lead">Upload notes, PDFs and useful links — discover materials shared by fellow students.</p>
        <form className="row g-2 justify-content-center mt-4" onSubmit={e => { e.preventDefault(); load(); }}>
          <div className="col-md-6">
            <input className="form-control form-control-lg" placeholder="Search by title, subject, keyword..." value={q} onChange={e => setQ(e.target.value)} />
          </div>
          <div className="col-md-2">
            <button className="btn btn-light btn-lg w-100">Search</button>
          </div>
        </form>
      </div>

      <div className="container py-4">
        <div className="d-flex flex-wrap gap-2 mb-4">
          <button className={`btn btn-sm ${!subject ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setSubject('')}>All</button>
          {subjects.map(s => (
            <button key={s} className={`btn btn-sm ${subject === s ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setSubject(s)}>{s}</button>
          ))}
        </div>

        {loading ? <div className="empty">Loading...</div> :
          items.length === 0 ? <div className="empty"><h5>No resources found</h5><p>Be the first to upload!</p></div> :
          <div className="row g-3">
            {items.map(r => (
              <div className="col-md-6 col-lg-4" key={r._id}>
                <ResourceCard r={r} onDelete={remove} canDelete={user && (user.id === r.uploadedBy?._id || user.role === 'admin')} />
              </div>
            ))}
          </div>
        }
      </div>
    </>
  );
}
