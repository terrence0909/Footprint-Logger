const mongoose = require('mongoose');

const ActivitySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  activityType: { type: String, required: true },
  category: { type: String, required: true, enum: ['transport', 'food', 'energy'] },
  description: { type: String },
  co2Value: { type: Number, required: true },
  quantity: { type: Number, required: true },
  date: { type: Date, required: true }
});

module.exports = mongoose.model('Activity', ActivitySchema);