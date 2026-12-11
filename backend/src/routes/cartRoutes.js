import { Router } from 'express';
import {
  addToUserCart,
  clearUserCart,
  getUserCart,
  removeFromUserCart,
  updateCartItemQty
} from '../data/mockStore.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.get('/', (req, res) => {
  res.json(getUserCart(req.user.id));
});

router.post('/', (req, res) => {
  const { productId, quantity = 1 } = req.body || {};
  if (!productId) {
    return res.status(400).json({ message: 'productId is required' });
  }

  try {
    const cart = addToUserCart(req.user.id, productId, quantity);
    res.status(201).json(cart);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Could not add item to cart' });
  }
});

router.put('/:productId', (req, res) => {
  const { quantity } = req.body || {};
  if (quantity === undefined) {
    return res.status(400).json({ message: 'quantity is required' });
  }

  try {
    const cart = updateCartItemQty(req.user.id, req.params.productId, quantity);
    res.json(cart);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Could not update cart item' });
  }
});

router.delete('/:productId', (req, res) => {
  const cart = removeFromUserCart(req.user.id, req.params.productId);
  res.json(cart);
});

router.delete('/', (req, res) => {
  const cart = clearUserCart(req.user.id);
  res.json(cart);
});

export default router;
