const router = require('express').Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const User = require('../models/User');
const Resource = require('../models/Resource');

router.get('/stats', auth, admin, async (_, res) => {
  const [users, resources] = await Promise.all([User.countDocuments(), Resource.countDocuments()]);
  res.json({ users, resources });
});

router.get('/users', auth, admin, async (_, res) => {
  res.json(await User.find().select('-password').sort('-createdAt'));
});

router.delete('/users/:id', auth, admin, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

module.exports = router;
