const router = require('express').Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Resource = require('../models/Resource');
const auth = require('../middleware/auth');

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, path.join(__dirname, '..', 'uploads')),
  filename: (_, file, cb) => cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '_'))
});
const upload = multer({ storage, limits: { fileSize: 20 * 1024 * 1024 } });

// list with optional search/subject filter
router.get('/', async (req, res) => {
  const { q, subject } = req.query;
  const filter = {};
  if (subject) filter.subject = new RegExp(`^${subject}$`, 'i');
  if (q) {
    const r = new RegExp(q, 'i');
    filter.$or = [{ title: r }, { description: r }, { subject: r }];
  }
  const list = await Resource.find(filter).populate('uploadedBy', 'name email').sort('-createdAt');
  res.json(list);
});

router.get('/subjects', async (_, res) => {
  const subjects = await Resource.distinct('subject');
  res.json(subjects.sort());
});

router.get('/:id', async (req, res) => {
  const r = await Resource.findById(req.params.id).populate('uploadedBy', 'name email');
  if (!r) return res.status(404).json({ msg: 'Not found' });
  res.json(r);
});

router.post('/', auth, upload.single('file'), async (req, res) => {
  try {
    const { title, subject, description, type, link, noteText } = req.body;
    if (!title || !subject || !type) return res.status(400).json({ msg: 'Missing fields' });
    const data = { title, subject, description, type, uploadedBy: req.user.id };
    if (type === 'file') {
      if (!req.file) return res.status(400).json({ msg: 'File required' });
      data.fileUrl = `/uploads/${req.file.filename}`;
    } else if (type === 'link') {
      if (!link) return res.status(400).json({ msg: 'Link required' });
      data.link = link;
    } else if (type === 'note') {
      if (!noteText) return res.status(400).json({ msg: 'Note text required' });
      data.noteText = noteText;
    }
    const r = await Resource.create(data);
    res.json(r);
  } catch (e) { res.status(500).json({ msg: e.message }); }
});

router.post('/:id/download', async (req, res) => {
  await Resource.findByIdAndUpdate(req.params.id, { $inc: { downloads: 1 } });
  res.json({ ok: true });
});

router.delete('/:id', auth, async (req, res) => {
  const r = await Resource.findById(req.params.id);
  if (!r) return res.status(404).json({ msg: 'Not found' });
  if (String(r.uploadedBy) !== req.user.id && req.user.role !== 'admin')
    return res.status(403).json({ msg: 'Forbidden' });
  if (r.fileUrl) {
    const p = path.join(__dirname, '..', r.fileUrl);
    if (fs.existsSync(p)) fs.unlinkSync(p);
  }
  await r.deleteOne();
  res.json({ ok: true });
});

module.exports = router;
