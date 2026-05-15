import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';

export default function ResourceDetail() {
  const { id } = useParams();
  const [r, setR] = useState(null);
  useEffect(() => { api.get(`/resources/${id}`).then(res => setR(res.data)); }, [id]);
  if (!r) return <div className="container py-5 text-center">Loading...</div>;

  const open = async () => {
    await api.post(`/resources/${id}/download`).catch(() => {});
    if (r.type === 'file') window.open(r.fileUrl, '_blank');
    else if (r.type === 'link') window.open(r.link, '_blank');
  };

  return (
    <div className="container py-4" style={{ maxWidth: 800 }}>
      <Link to="/" className="text-muted small">← Back</Link>
      <div className="card border-0 shadow-sm mt-2 p-4">
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div>
            <span className="subject-pill me-2">{r.subject}</span>
            <span className={`subject-pill type-badge-${r.type}`}>{r.type.toUpperCase()}</span>
          </div>
          <small className="text-muted">{r.downloads} views</small>
        </div>
        <h2>{r.title}</h2>
        <p className="text-muted">Uploaded by <strong>{r.uploadedBy?.name}</strong></p>
        <p>{r.description}</p>

        {r.type === 'note' && (
          <div className="bg-light p-3 rounded" style={{ whiteSpace: 'pre-wrap' }}>{r.noteText}</div>
        )}
        {r.type !== 'note' && (
          <button className="btn btn-primary mt-3" onClick={open}>
            {r.type === 'file' ? 'Download File' : 'Open Link'}
          </button>
        )}
      </div>
    </div>
  );
}
