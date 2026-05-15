const mongoose = require('mongoose');
const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { type: String, required: true },
  description: { type: String, default: '' },
  type: { type: String, enum: ['file', 'link', 'note'], required: true },
  fileUrl: { type: String, default: '' },
  link: { type: String, default: '' },
  noteText: { type: String, default: '' },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  downloads: { type: Number, default: 0 }
}, { timestamps: true });
module.exports = mongoose.model('Resource', resourceSchema);
