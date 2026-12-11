import { Router } from 'express';
import { createOrder, getOrderById, getUserOrders } from '../data/mockStore.js';
import { authenticate } from '../middleware/auth.js';
import { validateOrderInput } from '../validators/validation.js';

const router = Router();

router.use(authenticate);

router.get('/my', (req, res) => {
  res.json(getUserOrders(req.user.id));
});

router.get('/:id', (req, res) => {
  const order = getOrderById(req.params.id);
  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  if (order.userId !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'You do not have permission to view this order' });
  }

  res.json(order);
});

router.post('/', (req, res) => {
  const validation = validateOrderInput(req.body || {});
  if (!validation.valid) {
    return res.status(400).json({ message: validation.message, errors: validation.errors });
  }

  try {
    const order = createOrder(req.user.id, req.body);
    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Could not place order' });
  }
});

export default router;
