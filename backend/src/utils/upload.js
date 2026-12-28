import { get, put } from '@vercel/blob';
import { persistent } from '../data/storage.js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const UPLOADS_ROOT = process.env.VERCEL ? '/tmp/uploads' : path.resolve(__dirname, '../../uploads');

const ALLOWED_MIME_TYPES = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif'
};

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

/**
 * Saves a base64 data URL image into backend/uploads/<folder> and returns the public /uploads/... URL.
 */
export const saveBase64Image = async (dataUrl, folder = 'avatars', prefix = 'img') => {
  if (!dataUrl || typeof dataUrl !== 'string') {
    throw new Error('Image data is required');
  }

  const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=]+)$/);
  if (!match) {
    throw new Error('Invalid image format. Please upload a PNG, JPG, WEBP, or GIF image.');
  }

  const mimeType = match[1].toLowerCase();
  const ext = ALLOWED_MIME_TYPES[mimeType];
  if (!ext) {
    throw new Error('Unsupported image type. Allowed: PNG, JPG, WEBP, GIF.');
  }

  const buffer = Buffer.from(match[2], 'base64');
  if (!buffer.length || buffer.length > MAX_IMAGE_BYTES) {
    throw new Error('Image size must be between 1 byte and 5 MB.');
  }

  const safeFolder = folder.replace(/[^a-zA-Z0-9_-]/g, '') || 'misc';
  const safePrefix = prefix.replace(/[^a-zA-Z0-9_-]/g, '') || 'img';
  if (persistent) {
    const image = await put('uploads/' + safeFolder + '/' + safePrefix + '.' + ext, buffer, {
      access: 'private', addRandomSuffix: true, contentType: mimeType
    });
    return '/' + image.pathname;
  }
  const targetDir = path.join(UPLOADS_ROOT, safeFolder);
  fs.mkdirSync(targetDir, { recursive: true });

  const fileName = `${safePrefix}-${Date.now()}-${Math.round(Math.random() * 1e6)}.${ext}`;
  const fullPath = path.join(targetDir, fileName);
  fs.writeFileSync(fullPath, buffer);

  return `/uploads/${safeFolder}/${fileName}`;
};
export const serveImage = async (req, res, next) => {
  if (!/^\/(avatars|products)\/[\w-]+\.(jpg|png|gif|webp)$/.test(req.path)) {
    return res.sendStatus(404);
  }
  try {
    const file = await get('uploads' + req.path, { access: 'private' });
    if (!file) return res.sendStatus(404);
    res.set('X-Content-Type-Options', 'nosniff');
    res.type(file.blob.contentType);
    res.send(Buffer.from(await new Response(file.stream).arrayBuffer()));
  } catch (error) {
    next(error);
  }
};
