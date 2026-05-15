import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

export default function Upload() {
  const nav = useNavigate();
  const [form, setForm] = useState({ title: '', subject: '', description: '', type: 'file', link: '', noteText: '' });
  const [file, setFile] = useState(null);
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);

  const update = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault(); setErr(''); setBusy(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (form.type === 'file' && file) fd.append('file', file);
      await api.post('/resources', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      nav('/');
    } catch (e) { setErr(e.response?.data?.msg || 'Upload failed'); }
    finally { setBusy(false); }
  };

  return (
    <div className="container py-4" style={{ maxWidth: 700 }}>
      <h3 className="mb-4">Upload a Resource</h3>
      {err && <div className="alert alert-danger">{err}</div>}
      <form onSubmit={submit} className="card p-4 shadow-sm border-0">
        <label className="form-label">Title</label>
        <input className="form-control mb-3" name="title" value={form.title} onChange={update} required />

        <label className="form-label">Subject</label>
        <input className="form-control mb-3" name="subject" value={form.subject} onChange={update} placeholder="e.g. Mathematics, DBMS" required />

        <label className="form-label">Description</label>
        <textarea className="form-control mb-3" name="description" rows="3" value={form.description} onChange={update} />

        <label className="form-label">Resource Type</label>
        <select className="form-select mb-3" name="type" value={form.type} onChange={update}>
          <option value="file">PDF / File</option>
          <option value="link">External Link</option>
          <option value="note">Quick Note</option>
        </select>

        {form.type === 'file' && (
          <>
            <label className="form-label">File (max 20MB)</label>
            <input type="file" className="form-control mb-3" onChange={e => setFile(e.target.files[0])} required />
          </>
        )}
        {form.type === 'link' && (
          <>
            <label className="form-label">Link URL</label>
            <input className="form-control mb-3" name="link" value={form.link} onChange={update} placeholder="https://..." required />
          </>
        )}
        {form.type === 'note' && (
          <>
            <label className="form-label">Note Content</label>
            <textarea className="form-control mb-3" name="noteText" rows="6" value={form.noteText} onChange={update} required />
          </>
        )}

        <button className="btn btn-primary" disabled={busy}>{busy ? 'Uploading...' : 'Upload'}</button>
      </form>
    </div>
  );
}
