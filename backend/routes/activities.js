const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Activity = require('../models/Activity');

const FACTORS = {
  'Car travel': { f: 0.21, c: 'transport' },
  'Public transit': { f: 0.08, c: 'transport' },
  'Flight': { f: 0.255, c: 'transport' },
  'Bike/Walk': { f: 0, c: 'transport' },
  'Meat-based meal': { f: 6.61, c: 'food' },
  'Electricity use': { f: 0.5, c: 'energy' },
  'Recycling day': { f: -0.5, c: 'energy' }
};

router.get('/', auth, async (req, res) => {
  const activities = await Activity.find({ userId: req.user.id }).sort({ date: -1 });
  res.json(activities);
});

router.post('/', auth, async (req, res) => {
  const { activityType, quantity, date, description } = req.body;
  const config = FACTORS[activityType];
  const newActivity = new Activity({
    userId: req.user.id,
    activityType,
    category: config.c,
    description,
    co2Value: quantity * config.f,
    quantity,
    date
  });
  await newActivity.save();
  res.json(newActivity);
});

router.delete('/:id', auth, async (req, res) => {
  await Activity.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Deleted' });
});

router.get('/summary', auth, async (req, res) => {
  const activities = await Activity.find({ userId: req.user.id });
  const total = activities.reduce((acc, curr) => acc + curr.co2Value, 0);
  res.json({ weeklyTotal: total, communityAverage: 45.5 });
});

module.exports = router;