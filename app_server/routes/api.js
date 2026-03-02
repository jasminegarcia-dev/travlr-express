const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifyToken');
const fs = require('fs');
const path = require('path');

const tripsFile = path.join(__dirname, '../../trips.json');

/* GET all trips (PUBLIC) */
router.get('/trips', (req, res) => {
  const trips = JSON.parse(fs.readFileSync(tripsFile));
  res.json(trips);
});

/* GET one trip (PUBLIC) */
router.get('/trips/:tripId', (req, res) => {
  const trips = JSON.parse(fs.readFileSync(tripsFile));
  const trip = trips.find(t => t.code === req.params.tripId);
  res.json(trip);
});

/* CREATE trip (PROTECTED) */
router.post('/trips', verifyToken, (req, res) => {
  const trips = JSON.parse(fs.readFileSync(tripsFile));
  trips.push(req.body);
  fs.writeFileSync(tripsFile, JSON.stringify(trips, null, 2));
  res.status(201).json(req.body);
});

/* UPDATE trip (PROTECTED) */
router.put('/trips/:tripId', verifyToken, (req, res) => {
  let trips = JSON.parse(fs.readFileSync(tripsFile));
  trips = trips.map(t =>
    t.code === req.params.tripId ? req.body : t
  );
  fs.writeFileSync(tripsFile, JSON.stringify(trips, null, 2));
  res.json(req.body);
});

/* DELETE trip (PROTECTED) */
router.delete('/trips/:tripId', verifyToken, (req, res) => {
  let trips = JSON.parse(fs.readFileSync(tripsFile));
  trips = trips.filter(t => t.code !== req.params.tripId);
  fs.writeFileSync(tripsFile, JSON.stringify(trips, null, 2));
  res.json({ message: "Deleted" });
});

module.exports = router;