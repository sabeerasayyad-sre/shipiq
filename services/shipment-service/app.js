const express = require('express');

const app = express();

app.use(express.json());

let shipments = [
  {
    shipmentId: "SHIP001",
    orderId: "ORD001",
    status: "Created",
    origin: "Hyderabad",
    destination: "Bangalore"
  }
];

app.get('/', (req, res) => {
  res.send('Shipment Service Running');
});

app.get('/shipments', (req, res) => {
  res.json(shipments);
});

app.get('/shipments/:id', (req, res) => {

  const shipment = shipments.find(
    s => s.shipmentId === req.params.id
  );

  if (!shipment) {
    return res.status(404).json({
      message: 'Shipment not found'
    });
  }

  res.json(shipment);
});

app.post('/shipments', (req, res) => {

  const shipment = {
    shipmentId: `SHIP00${shipments.length + 1}`,
    orderId: req.body.orderId,
    status: "Created",
    origin: req.body.origin,
    destination: req.body.destination
  };

  shipments.push(shipment);

  res.status(201).json(shipment);
});

app.listen(3001, () => {
  console.log('Shipment Service running on port 3001');
});