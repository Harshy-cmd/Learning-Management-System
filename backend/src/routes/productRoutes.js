import { Router } from 'express';
import {
  createProduct,
  deleteProduct,
  getProductById,
  getProductCategories,
  getProducts,
  updateProduct
} from '../data/mockStore.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { saveBase64Image } from '../utils/upload.js';
import { validateProductInput } from '../validators/validation.js';

const router = Router();

router.get('/categories', (req, res) => {
  res.json(getProductCategories());
});

router.get('/', (req, res) => {
  const { search = '', category = '', sort = '' } = req.query;
  res.json(getProducts({ search, category, sort }));
});

router.get('/:id', (req, res) => {
  const product = getProductById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
});

router.post('/upload-image', authenticate, authorize('admin'), async (req, res) => {
  const { imageData } = req.body || {};
  try {
    const imageUrl = await saveBase64Image(imageData, 'products', 'product');
    res.status(201).json({ imageUrl });
  } catch (error) {
    res.status(400).json({ message: error.message || 'Image upload failed' });
  }
});

router.post('/', authenticate, authorize('admin'), async (req, res) => {
  const validation = validateProductInput(req.body || {}, false);
  if (!validation.valid) {
    return res.status(400).json({ message: validation.message, errors: validation.errors });
  }

  try {
    const payload = { ...req.body };
    if (payload.imageData) {
      payload.image = await saveBase64Image(payload.imageData, 'products', 'product');
    }
    const product = createProduct(payload);
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Unable to create product' });
  }
});

router.put('/:id', authenticate, authorize('admin'), async (req, res) => {
  const validation = validateProductInput(req.body || {}, true);
  if (!validation.valid) {
    return res.status(400).json({ message: validation.message, errors: validation.errors });
  }

  try {
    const payload = { ...req.body };
    if (payload.imageData) {
      payload.image = await saveBase64Image(payload.imageData, 'products', 'product');
    }
    const product = updateProduct(req.params.id, payload);
    res.json(product);
  } catch (error) {
    res.status(404).json({ message: error.message || 'Product not found' });
  }
});

router.delete('/:id', authenticate, authorize('admin'), (req, res) => {
  try {
    const removed = deleteProduct(req.params.id);
    res.json({ deleted: true, product: removed });
  } catch (error) {
    res.status(404).json({ message: error.message || 'Product not found' });
  }
});

export default router;
