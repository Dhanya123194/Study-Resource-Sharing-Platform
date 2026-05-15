import { Link } from 'react-router-dom';
import api from '../utils/api';

export default function ResourceCard({ r, onDelete, canDelete }) {
  const typeClass = `subject-pill type-badge-${r.type}`;
  const handleOpen = async () => {
    await api.post(`/resources/${r._id}/download`).catch(() => {});
    if (r.type === 'file') window.open(r.fileUrl, '_blank');
    else if (r.type === 'link') window.open(r.link, '_blank');
  };
  return (
    <div className="card card-resource h-100">
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between mb-2">
          <span className="subject-pill">{r.subject}</span>
          <span className={typeClass}>{r.type.toUpperCase()}</span>
        </div>
        <h5 className="card-title">{r.title}</h5>
        <p className="card-text text-muted small flex-grow-1">{r.description?.slice(0, 120) || 'No description'}</p>
        <div className="text-muted small mb-2">
          By {r.uploadedBy?.name || 'Unknown'} · {r.downloads} views
        </div>
        <div className="d-flex gap-2">
          <Link to={`/resource/${r._id}`} className="btn btn-outline-primary btn-sm flex-grow-1">View</Link>
          {r.type !== 'note' && (
            <button onClick={handleOpen} className="btn btn-primary btn-sm flex-grow-1">
              {r.type === 'file' ? 'Download' : 'Open'}
            </button>
          )}
          {canDelete && <button onClick={() => onDelete(r._id)} className="btn btn-outline-danger btn-sm">✕</button>}
        </div>
      </div>
    </div>
  );
}
