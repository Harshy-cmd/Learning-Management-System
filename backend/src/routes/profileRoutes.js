import { Router } from 'express';
import {
  changeUserPassword,
  sanitizeUser,
  updateUserAvatar,
  updateUserProfile
} from '../data/mockStore.js';
import { authenticate } from '../middleware/auth.js';
import { saveBase64Image } from '../utils/upload.js';
import {
  validateChangePasswordInput,
  validateProfileUpdateInput
} from '../validators/validation.js';

const router = Router();

router.use(authenticate);

router.get('/', (req, res) => {
  res.json({ user: sanitizeUser(req.user) });
});

router.put('/', async (req, res) => {
  const validation = validateProfileUpdateInput(req.body || {});
  if (!validation.valid) {
    return res.status(400).json({ message: validation.message, errors: validation.errors });
  }

  try {
    const updatedUser = updateUserProfile(req.user.id, req.body || {});
    res.json({ user: updatedUser, message: 'Profile updated successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message || 'Unable to update profile' });
  }
});

router.put('/password', async (req, res) => {
  const validation = validateChangePasswordInput(req.body || {});
  if (!validation.valid) {
    return res.status(400).json({ message: validation.message, errors: validation.errors });
  }

  try {
    await changeUserPassword(req.user.id, req.body.currentPassword, req.body.newPassword);
    res.json({ message: 'Password updated successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message || 'Unable to change password' });
  }
});

router.post('/avatar', async (req, res) => {
  const { imageData, imageUrl } = req.body || {};

  try {
    let resolvedUrl = '';
    if (imageData) {
      resolvedUrl = await saveBase64Image(imageData, 'avatars', req.user.id);
    } else if (imageUrl && typeof imageUrl === 'string' && imageUrl.trim()) {
      resolvedUrl = imageUrl.trim();
    } else {
      return res.status(400).json({ message: 'Please select an image file or provide an image URL' });
    }

    const updatedUser = updateUserAvatar(req.user.id, resolvedUrl);
    res.json({ user: updatedUser, avatarImage: resolvedUrl, message: 'Profile picture updated' });
  } catch (error) {
    res.status(400).json({ message: error.message || 'Failed to upload profile picture' });
  }
});

export default router;
