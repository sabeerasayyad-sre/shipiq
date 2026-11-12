const express = require('express');

const app = express();

app.use(express.json());

let orders = [
  {
    id: 1,
    customer: 'Sabeer',
    product: 'Laptop'
  }
];

app.get('/', (req, res) => {
  res.send('ShipIQ Order Service Running');
});

app.get('/orders', (req, res) => {
  res.json(orders);
});

app.get('/orders/:id', (req, res) => {
  const order = orders.find(
    o => o.id === parseInt(req.params.id)
  );

  if (!order) {
    return res.status(404).json({
      message: 'Order not found'
    });
  }

  res.json(order);
});

app.post('/orders', (req, res) => {

  const order = {
    id: orders.length + 1,
    customer: req.body.customer,
    product: req.body.product
  };

  orders.push(order);

  res.status(201).json(order);
});

app.listen(3000, () => {
  console.log('Order Service running on port 3000');
});