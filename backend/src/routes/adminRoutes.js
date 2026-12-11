import { Router } from 'express';
import {
  deleteUserByAdmin,
  getAdminDashboard,
  getAllOrders,
  getAllUsers,
  updateOrderStatus,
  updateUserByAdmin
} from '../data/mockStore.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { ORDER_STATUSES, VALID_ROLES } from '../validators/validation.js';

const router = Router();

router.use(authenticate, authorize('admin'));

router.get('/dashboard', (req, res) => {
  res.json(getAdminDashboard());
});

router.get('/users', (req, res) => {
  res.json(getAllUsers());
});

router.put('/users/:id', (req, res) => {
  const { role, isActive, name } = req.body || {};
  if (role && !VALID_ROLES.includes(role)) {
    return res.status(400).json({ message: 'Invalid role selected' });
  }

  try {
    const updated = updateUserByAdmin(req.params.id, { role, isActive, name }, req.user.id);
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Unable to update user' });
  }
});

router.delete('/users/:id', (req, res) => {
  try {
    const deleted = deleteUserByAdmin(req.params.id, req.user.id);
    res.json({ deleted: true, user: deleted });
  } catch (error) {
    res.status(400).json({ message: error.message || 'Unable to delete user' });
  }
});

router.get('/orders', (req, res) => {
  res.json(getAllOrders());
});

router.put('/orders/:id/status', (req, res) => {
  const { status } = req.body || {};
  if (!ORDER_STATUSES.includes(status)) {
    return res.status(400).json({
      message: `Invalid order status. Allowed: ${ORDER_STATUSES.join(', ')}`
    });
  }

  try {
    const updated = updateOrderStatus(req.params.id, status);
    res.json(updated);
  } catch (error) {
    res.status(404).json({ message: error.message || 'Order not found' });
  }
});

export default router;
