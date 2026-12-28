import { persistent, loadState } from './data/storage.js';
import { serveImage } from './utils/upload.js';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';

import {
  initializeStore,
  getPublicCourses,
  getCourseById,
  getCategories,
  getDashboardData,
  getInstructorDashboard,
  getAdminDashboard,
  createCourse,
  enrollStudent,
  completeLesson,
  updateCourse
} from './data/mockStore.js';
import { connectDB } from './config/db.js';
import { authenticate, authorize } from './middleware/auth.js';
import { UPLOADS_ROOT } from './utils/upload.js';
import authRoutes from './routes/authRoutes.js';
import profileRoutes from './routes/profileRoutes.js';
import productRoutes from './routes/productRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(morgan('dev'));
app.use('/uploads', persistent ? serveImage : express.static(UPLOADS_ROOT));

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false
});

app.use('/api/auth', authLimiter);

let routesRegistered = false;

export const registerAppRoutes = () => {
  if (routesRegistered) return app;
  routesRegistered = true;

  const seed = initializeStore();

  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'LearnSphere API', mode: persistent ? 'persistent' : 'demo' });
  });

  if (persistent) app.use('/api', loadState(seed));

  // Modular feature routes
  app.use('/api/auth', authRoutes);
  app.use('/api/profile', profileRoutes);
  app.use('/api/products', productRoutes);
  app.use('/api/cart', cartRoutes);
  app.use('/api/orders', orderRoutes);
  app.use('/api/admin', adminRoutes);

  // Existing LMS routes preserved
  app.get('/api/categories', (req, res) => {
    res.json(getCategories());
  });

  app.get('/api/public/courses', (req, res) => {
    const featured = req.query.featured === 'true';
    res.json(getPublicCourses(featured));
  });

  app.get('/api/public/courses/:id', (req, res) => {
    const course = getCourseById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.json(course);
  });

  app.get('/api/dashboard/student', authenticate, authorize('student'), (req, res) => {
    res.json(getDashboardData(req.user));
  });

  app.get('/api/dashboard/instructor', authenticate, authorize('instructor'), (req, res) => {
    res.json(getInstructorDashboard(req.user.id));
  });

  app.get('/api/dashboard/admin', authenticate, authorize('admin'), (req, res) => {
    res.json(getAdminDashboard());
  });

  app.get('/api/courses', authenticate, (req, res) => {
    if (req.user.role === 'instructor') {
      return res.json(getPublicCourses(false).filter((course) => course.instructorId === req.user.id));
    }
    if (req.user.role === 'admin') {
      return res.json(getPublicCourses(false));
    }
    return res.json(getPublicCourses(false).filter((course) => req.user.enrollments?.includes(course.id)));
  });

  app.post('/api/courses', authenticate, authorize('instructor'), (req, res) => {
    const course = createCourse(req.body, req.user.id);
    res.status(201).json(course);
  });

  app.put('/api/courses/:id', authenticate, authorize('instructor'), (req, res) => {
    try {
      const course = updateCourse(req.params.id, req.body);
      res.json(course);
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  });

  app.post('/api/courses/:id/enroll', authenticate, authorize('student'), (req, res) => {
    try {
      const result = enrollStudent(req.user.id, req.params.id);
      res.json(result);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  });

  app.post('/api/lessons/:lessonId/complete', authenticate, (req, res) => {
    try {
      const result = completeLesson(req.user.id, req.params.lessonId);
      res.json(result);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  });

  app.use((error, req, res, next) => {
    console.error(error);
    res.status(500).json({ message: 'Something went wrong on the server' });
  });

  return app;
};

export const startServer = async (port = process.env.PORT || 5000) => {
  await connectDB();
  registerAppRoutes();

  app.listen(port, () => {
    console.log(`LearnSphere server listening on http://localhost:${port}`);
  });
};

export default app;
