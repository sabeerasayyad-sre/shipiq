const express = require('express');

const app = express();

app.use(express.json());

let shipments = [
  {
    shipmentId: "SHIP001",
    orderId: "ORD001",
    status: "Created"
  }
];

app.get('/', (req, res) => {
  res.send('Shipment Service Running');
});

app.get('/shipments', (req, res) => {
  res.json(shipments);
});

app.post('/shipments', (req, res) => {

  const shipment = {
    shipmentId: `SHIP00${shipments.length + 1}`,
    orderId: req.body.orderId,
    status: "Created"
  };

  shipments.push(shipment);

  res.status(201).json(shipment);
});

app.listen(3001, () => {
  console.log('Shipment Service running on port 3001');
});