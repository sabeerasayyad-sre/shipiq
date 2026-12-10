const express = require('express');

const app = express();

app.use(express.json());

let trackingData = [
  {
    trackingId: "TRK001",
    shipmentId: "SHIP001",
    status: "In Transit",
    location: "Hyderabad Hub"
  }
];

app.get('/', (req, res) => {
  res.send('Tracking Service Running');
});

app.get('/tracking', (req, res) => {
  res.json(trackingData);
});

app.get('/tracking/:id', (req, res) => {
  const tracking = trackingData.find(
    t => t.trackingId === req.params.id
  );

  if (!tracking) {
    return res.status(404).json({
      message: 'Tracking record not found'
    });
  }

  res.json(tracking);
});

app.listen(3002, () => {
  console.log('Tracking Service running on port 3002');
});