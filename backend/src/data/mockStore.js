import { scopedStore, persistent } from './storage.js';
import bcrypt from 'bcryptjs';

const store = scopedStore({
  categories: [
    { id: 'design', name: 'Design' },
    { id: 'development', name: 'Development' },
    { id: 'business', name: 'Business' },
    { id: 'data', name: 'Data & AI' }
  ],
  productCategories: [
    { id: 'study-guides', name: 'Study Guides' },
    { id: 'hardware-kits', name: 'Hardware Kits' },
    { id: 'workbooks', name: 'Workbooks' },
    { id: 'digital-bundles', name: 'Digital Bundles' },
    { id: 'merchandise', name: 'Merchandise' }
  ],
  users: [],
  courses: [],
  products: [],
  carts: {},
  orders: [],
  notifications: []
});

const createHash = (password) => bcrypt.hashSync(password, 10);

const seedUsers = () => [
  {
    id: 'user-student',
    name: 'Aisha Rahman',
    email: 'student@learnsphere.com',
    password: createHash('Password123'),
    role: 'student',
    avatar: 'AR',
    avatarImage: '',
    phone: '+1 (555) 234-5678',
    bio: 'Frontend engineering student building modern React and Node.js applications.',
    address: {
      street: '420 Learning Way',
      city: 'Austin',
      state: 'TX',
      postalCode: '78701',
      country: 'United States'
    },
    isActive: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'user-instructor',
    name: 'Daniel Kim',
    email: 'instructor@learnsphere.com',
    password: createHash('Password123'),
    role: 'instructor',
    avatar: 'DK',
    avatarImage: '',
    phone: '+1 (555) 345-6789',
    bio: 'Senior software architect and curriculum designer at LearnSphere.',
    address: {
      street: '88 Studio Plaza',
      city: 'Seattle',
      state: 'WA',
      postalCode: '98101',
      country: 'United States'
    },
    isActive: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'user-admin',
    name: 'Priya Nair',
    email: 'admin@learnsphere.com',
    password: createHash(persistent ? process.env.INITIAL_ADMIN_PASSWORD.trim() : 'Password123'),
    role: 'admin',
    avatar: 'PN',
    avatarImage: '',
    phone: '+1 (555) 987-6543',
    bio: 'Platform administrator overseeing LearnSphere courses, store products, and orders.',
    address: {
      street: '100 Campus Blvd',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94105',
      country: 'United States'
    },
    isActive: true,
    createdAt: new Date().toISOString()
  }
];

const seedCourses = () => [
  {
    id: 'course-react-pro',
    title: 'Modern React for Product Teams',
    shortDescription: 'Ship real-world React experiences with scalable frontend patterns and reusable UI systems.',
    description: 'This course teaches product-minded frontend engineering using React, state management, routing, testing, and performance tuning.',
    thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    category: 'development',
    instructorId: 'user-instructor',
    difficulty: 'Intermediate',
    language: 'English',
    price: 89,
    isFree: false,
    learningObjectives: ['Build modular React interfaces', 'Manage app state cleanly', 'Ship production-grade frontend workflows'],
    prerequisites: ['Basic JavaScript knowledge'],
    modules: [
      {
        id: 'mod-react-1',
        title: 'React Foundations',
        lessons: [
          { id: 'lesson-react-1', title: 'Welcome and setup', description: 'Set up an efficient frontend workflow.', type: 'video', duration: 9, videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', isPreview: true },
          { id: 'lesson-react-2', title: 'Component composition', description: 'Create reusable UI blocks.', type: 'text', duration: 12, isPreview: false },
          { id: 'lesson-react-3', title: 'State and events', description: 'Manage interactivity in a predictable way.', type: 'pdf', duration: 8, resourceUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', isPreview: false }
        ]
      },
      {
        id: 'mod-react-2',
        title: 'Routing and Performance',
        lessons: [
          { id: 'lesson-react-4', title: 'Client-side routing', description: 'Navigate between screens with route guards.', type: 'video', duration: 14, videoUrl: 'https://www.w3schools.com/html/movie.mp4', isPreview: true },
          { id: 'lesson-react-5', title: 'Optimizing renders', description: 'Improve app performance with memoization and code splitting.', type: 'text', duration: 15, isPreview: false }
        ]
      }
    ],
    status: 'published',
    rating: 4.8,
    enrollmentCount: 2140,
    createdAt: new Date().toISOString()
  },
  {
    id: 'course-node-api',
    title: 'Node.js API Mastery',
    shortDescription: 'Create secure, scalable backend services with Express and authentication best practices.',
    description: 'Learn how to structure a real API, validate user input, protect endpoints, and ship production-ready services.',
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
    category: 'development',
    instructorId: 'user-instructor',
    difficulty: 'Advanced',
    language: 'English',
    price: 99,
    isFree: false,
    learningObjectives: ['Build RESTful APIs', 'Authenticate users safely', 'Manage APIs for production'],
    prerequisites: ['JavaScript basics'],
    modules: [
      {
        id: 'mod-node-1',
        title: 'API design',
        lessons: [
          { id: 'lesson-node-1', title: 'HTTP fundamentals', description: 'Understand endpoints, methods, and status codes.', type: 'video', duration: 10, videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', isPreview: true },
          { id: 'lesson-node-2', title: 'Project structure', description: 'Organize routes, controllers, and services.', type: 'text', duration: 18, isPreview: false }
        ]
      }
    ],
    status: 'published',
    rating: 4.9,
    enrollmentCount: 1685,
    createdAt: new Date().toISOString()
  },
  {
    id: 'course-ux-design',
    title: 'UX Research and Design Systems',
    shortDescription: 'Turn customer problems into intuitive experiences with research and reusable design patterns.',
    description: 'This course covers research, information architecture, design systems, and prototyping with a focus on measurable product quality.',
    thumbnail: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    category: 'design',
    instructorId: 'user-instructor',
    difficulty: 'Beginner',
    language: 'English',
    price: 49,
    isFree: false,
    learningObjectives: ['Map user needs', 'Design scalable interfaces', 'Validate decisions with research'],
    prerequisites: ['None'],
    modules: [
      {
        id: 'mod-ux-1',
        title: 'Foundations',
        lessons: [
          { id: 'lesson-ux-1', title: 'User-centered principles', description: 'Explore common UX frameworks and patterns.', type: 'video', duration: 11, videoUrl: 'https://www.w3schools.com/html/movie.mp4', isPreview: true },
          { id: 'lesson-ux-2', title: 'Design systems basics', description: 'Create consistency through implementation patterns.', type: 'text', duration: 13, isPreview: false }
        ]
      }
    ],
    status: 'published',
    rating: 4.7,
    enrollmentCount: 1350,
    createdAt: new Date().toISOString()
  }
];

const seedProducts = () => [
  {
    id: 'prod-react-handbook',
    name: 'Modern React Engineering Handbook',
    description: 'Comprehensive 320-page hardcover & digital reference covering hooks, state architecture, routing patterns, and performance optimization.',
    price: 39,
    category: 'study-guides',
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=1000&q=80',
    stock: 34,
    rating: 4.9,
    badge: 'Bestseller',
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-iot-starter-kit',
    name: 'LearnSphere IoT & Embedded Starter Kit',
    description: 'Hands-on microcontroller kit with breadboard, sensors, jumper wires, and step-by-step lab cards for hardware prototyping courses.',
    price: 84,
    category: 'hardware-kits',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
    stock: 18,
    rating: 4.8,
    badge: 'Lab Kit',
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-system-design-workbook',
    name: 'System Design Architecture Workbook',
    description: 'Structured interview and architecture workbook with 45 real-world scaling exercises, diagrams, and API blueprints.',
    price: 29,
    category: 'workbooks',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=80',
    stock: 52,
    rating: 4.7,
    badge: 'New',
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-ux-wireframe-deck',
    name: 'UX Design Patterns & Wireframe Card Deck',
    description: 'Tactile 90-card UI/UX brainstorming deck for rapid user flow sketching, design critiques, and team workshops.',
    price: 24,
    category: 'study-guides',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1000&q=80',
    stock: 40,
    rating: 4.8,
    badge: 'Popular',
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-fullstack-bundle',
    name: 'Full-Stack Developer Resource Bundle',
    description: 'Curated digital bundle including Node.js API templates, React UI component starter kits, cheatsheets, and deployment checklists.',
    price: 59,
    category: 'digital-bundles',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1000&q=80',
    stock: 100,
    rating: 4.9,
    badge: 'Bundle',
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-desk-mat',
    name: 'LearnSphere Minimalist Developer Desk Mat',
    description: 'Smooth micro-woven desk mat (900x400mm) with stitched edges and subtle LearnSphere indigo accents for long coding sessions.',
    price: 32,
    category: 'merchandise',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1000&q=80',
    stock: 25,
    rating: 4.6,
    badge: 'Gear',
    createdAt: new Date().toISOString()
  }
];

const seedOrders = () => [
  {
    id: 'ORD-1001',
    userId: 'user-student',
    customerDetails: {
      fullName: 'Aisha Rahman',
      email: 'student@learnsphere.com',
      phone: '+1 (555) 234-5678'
    },
    deliveryAddress: {
      street: '420 Learning Way',
      city: 'Austin',
      state: 'TX',
      postalCode: '78701',
      country: 'United States'
    },
    items: [
      {
        productId: 'prod-react-handbook',
        name: 'Modern React Engineering Handbook',
        price: 39,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=1000&q=80',
        lineTotal: 39
      }
    ],
    subtotal: 39,
    shipping: 8,
    total: 47,
    status: 'Shipped',
    statusHistory: [
      { status: 'Pending', timestamp: new Date(Date.now() - 86400000 * 3).toISOString() },
      { status: 'Confirmed', timestamp: new Date(Date.now() - 86400000 * 2).toISOString() },
      { status: 'Processing', timestamp: new Date(Date.now() - 86400000).toISOString() },
      { status: 'Shipped', timestamp: new Date(Date.now() - 3600000 * 6).toISOString() }
    ],
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 6).toISOString()
  }
];

export const initializeStore = () => {
  if (!store.users.length) {
    store.users = seedUsers();
    store.courses = seedCourses();
    store.products = seedProducts();
    store.orders = seedOrders();
    store.carts = {
      'user-student': []
    };
    store.notifications = [
      { id: 'n1', userId: 'user-student', title: 'New lesson unlocked', message: 'Your React workshop now includes a new module on performance tuning.', date: new Date().toISOString(), unread: true },
      { id: 'n2', userId: 'user-student', title: 'Quiz reminder', message: 'Complete the frontend quiz before Friday to lock your completion badge.', date: new Date().toISOString(), unread: false }
    ];
    const student = store.users.find((user) => user.id === 'user-student');
    student.enrollments = ['course-react-pro'];
    student.completedLessons = ['lesson-react-1'];
  }
  return store;
};

export const getPublicCourses = (featuredOnly = false) => {
  const courses = store.courses.filter((course) => course.status === 'published');
  return featuredOnly ? courses.slice(0, 3) : courses;
};

export const getCourseById = (courseId) => store.courses.find((course) => course.id === courseId);

export const getUserByEmail = (email) => store.users.find((user) => user.email.toLowerCase() === email.toLowerCase());

export const getUserById = (userId) => store.users.find((user) => user.id === userId);

export const sanitizeUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  avatar: user.avatar,
  avatarImage: user.avatarImage || '',
  phone: user.phone || '',
  bio: user.bio || '',
  address: user.address || {
    street: '',
    city: '',
    state: '',
    postalCode: '',
    country: ''
  },
  isActive: user.isActive !== false,
  createdAt: user.createdAt,
  completedLessons: user.completedLessons || [],
  enrollments: user.enrollments || []
});

export const createUser = (payload) => {
  const existing = getUserByEmail(payload.email);
  if (existing) {
    throw new Error('User already exists');
  }

  const trimmedName = (payload.name || '').trim();
  const newUser = {
    id: `user-${Date.now()}`,
    name: trimmedName,
    email: payload.email.trim().toLowerCase(),
    password: createHash(payload.password),
    role: payload.role === 'instructor' ? 'instructor' : 'student',
    avatar: (trimmedName || 'U').split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase(),
    avatarImage: '',
    phone: '',
    bio: '',
    address: {
      street: '',
      city: '',
      state: '',
      postalCode: '',
      country: ''
    },
    isActive: true,
    createdAt: new Date().toISOString(),
    enrollments: []
  };

  store.users.push(newUser);
  store.carts[newUser.id] = [];
  return sanitizeUser(newUser);
};

export const getDashboardData = (user) => {
  const enrolledCourseIds = user.enrollments || [];
  const enrolledCourses = store.courses.filter((course) => enrolledCourseIds.includes(course.id));

  const completed = new Set(user.completedLessons);
  const courseProgress = enrolledCourses.map(course => {
    const lessons = (course.modules || []).flatMap(m => m.lessons || []);
    const lessonsCompleted = lessons.filter(l => completed.has(l.id)).length;
    return {
      courseId: course.id, title: course.title, lessonsCompleted,
      progress: lessons.length ? Math.round(100 * lessonsCompleted / lessons.length) : 0
    };
  });

  return {
    overview: {
      enrolledCourses: enrolledCourses.length,
      completedLessons: courseProgress.reduce((sum, c) => sum + c.lessonsCompleted, 0),
      certificates: courseProgress.filter(c => c.progress === 100).length,
      notifications: store.notifications.filter((n) => n.userId === user.id).length
    },
    courses: enrolledCourses,
    progress: courseProgress,
    notifications: store.notifications.filter((n) => n.userId === user.id)
  };
};

export const getInstructorDashboard = (instructorId) => {
  const courses = store.courses.filter((course) => course.instructorId === instructorId);
  return {
    stats: {
      totalCourses: courses.length,
      publishedCourses: courses.filter((course) => course.status === 'published').length,
      pendingCourses: courses.filter((course) => course.status === 'draft').length,
      totalEnrollments: courses.reduce((sum, course) => sum + course.enrollmentCount, 0)
    },
    courses
  };
};

export const getAdminDashboard = () => {
  const storeRevenue = store.orders
    .filter((order) => order.status !== 'Cancelled')
    .reduce((sum, order) => sum + Number(order.total || 0), 0);

  return {
    stats: {
      totalUsers: store.users.length,
      activeStudents: store.users.filter((user) => user.role === 'student').length,
      totalCourses: store.courses.length,
      totalProducts: store.products.length,
      totalOrders: store.orders.length,
      storeRevenue: `$${storeRevenue.toFixed(2)}`,
      revenue: '$842,500'
    },
    users: store.users.map(sanitizeUser),
    courses: store.courses,
    products: store.products,
    orders: store.orders
  };
};

export const getCategories = () => store.categories;

export const createCourse = (payload, instructorId) => {
  const newCourse = {
    id: `course-${Date.now()}`,
    title: payload.title,
    shortDescription: payload.shortDescription,
    description: payload.description || payload.shortDescription,
    thumbnail: payload.thumbnail || 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    category: payload.category || 'development',
    instructorId,
    difficulty: payload.difficulty || 'Beginner',
    language: payload.language || 'English',
    price: Number(payload.price) || 0,
    isFree: Number(payload.price) === 0,
    learningObjectives: payload.learningObjectives || ['Learn the key concepts'],
    prerequisites: payload.prerequisites || ['No prior experience required'],
    modules: payload.modules || [{ id: `module-${Date.now()}`, title: 'Introduction', lessons: [] }],
    status: 'draft',
    rating: 5,
    enrollmentCount: 0,
    createdAt: new Date().toISOString()
  };

  store.courses.unshift(newCourse);
  return newCourse;
};

export const enrollStudent = (userId, courseId) => {
  const user = getUserById(userId);
  if (!user) {
    throw new Error('User not found');
  }

  if (!getCourseById(courseId)) throw new Error('Course not found');
  if (user.enrollments?.includes(courseId)) return { enrolled: true, courseId };
  if (!user.enrollments) {
    user.enrollments = [];
  }

  if (!user.enrollments.includes(courseId)) {
    user.enrollments.push(courseId);
  }

  const course = getCourseById(courseId);
  if (course) {
    course.enrollmentCount = (course.enrollmentCount || 0) + 1;
  }

  return { enrolled: true, courseId };
};

export const completeLesson = (userId, lessonId) => {
  const user = getUserById(userId);
  if (!user) {
    throw new Error('User not found');
  }

  if (!user.completedLessons) {
    user.completedLessons = [];
  }

  if (!user.completedLessons.includes(lessonId)) {
    user.completedLessons.push(lessonId);
  }

  return { completed: true, lessonId };
};

export const updateCourse = (courseId, payload) => {
  const course = getCourseById(courseId);
  if (!course) {
    throw new Error('Course not found');
  }

  Object.assign(course, payload);
  return course;
};

/* ---------------- Profile Management ---------------- */

export const updateUserProfile = (userId, payload) => {
  const user = getUserById(userId);
  if (!user) {
    throw new Error('User not found');
  }

  if (payload.email && payload.email.trim().toLowerCase() !== user.email.toLowerCase()) {
    const existing = getUserByEmail(payload.email.trim());
    if (existing && existing.id !== userId) {
      throw new Error('Email address is already in use');
    }
    user.email = payload.email.trim().toLowerCase();
  }

  if (payload.name !== undefined) {
    const trimmed = payload.name.trim();
    user.name = trimmed;
    user.avatar = trimmed.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase() || user.avatar;
  }

  if (payload.phone !== undefined) user.phone = payload.phone.trim();
  if (payload.bio !== undefined) user.bio = payload.bio.trim();

  if (payload.address && typeof payload.address === 'object') {
    user.address = {
      street: payload.address.street?.trim() || '',
      city: payload.address.city?.trim() || '',
      state: payload.address.state?.trim() || '',
      postalCode: payload.address.postalCode?.trim() || '',
      country: payload.address.country?.trim() || ''
    };
  }

  return sanitizeUser(user);
};

export const updateUserAvatar = (userId, avatarImage) => {
  const user = getUserById(userId);
  if (!user) {
    throw new Error('User not found');
  }

  user.avatarImage = avatarImage;
  return sanitizeUser(user);
};

export const changeUserPassword = async (userId, currentPassword, newPassword) => {
  const user = getUserById(userId);
  if (!user) {
    throw new Error('User not found');
  }

  const matches = await bcrypt.compare(currentPassword, user.password);
  if (!matches) {
    throw new Error('Current password is incorrect');
  }

  user.password = createHash(newPassword);
  return true;
};

/* ---------------- Product Management & Search/Filter/Sort ---------------- */

export const getProductCategories = () => store.productCategories;

export const getProducts = ({ search = '', category = '', sort = '' } = {}) => {
  let result = [...store.products];

  if (search && search.trim()) {
    const q = search.trim().toLowerCase();
    result = result.filter(
      (product) =>
        product.name.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q)
    );
  }

  if (category && category !== 'all') {
    result = result.filter((product) => product.category === category);
  }

  if (sort === 'price_asc') {
    result.sort((a, b) => Number(a.price) - Number(b.price));
  } else if (sort === 'price_desc') {
    result.sort((a, b) => Number(b.price) - Number(a.price));
  }

  return result;
};

export const getProductById = (productId) =>
  store.products.find((product) => product.id === productId);

export const createProduct = (payload) => {
  const newProduct = {
    id: `prod-${Date.now()}`,
    name: payload.name.trim(),
    description: payload.description.trim(),
    price: Number(payload.price),
    category: payload.category.trim(),
    image:
      payload.image?.trim() ||
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80',
    stock: payload.stock !== undefined ? Number(payload.stock) : 20,
    rating: Number(payload.rating) || 4.8,
    badge: payload.badge?.trim() || 'Featured',
    createdAt: new Date().toISOString()
  };

  store.products.unshift(newProduct);
  return newProduct;
};

export const updateProduct = (productId, payload) => {
  const product = getProductById(productId);
  if (!product) {
    throw new Error('Product not found');
  }

  if (payload.name !== undefined) product.name = payload.name.trim();
  if (payload.description !== undefined) product.description = payload.description.trim();
  if (payload.price !== undefined) product.price = Number(payload.price);
  if (payload.category !== undefined) product.category = payload.category.trim();
  if (payload.image !== undefined && payload.image.trim()) product.image = payload.image.trim();
  if (payload.stock !== undefined) product.stock = Number(payload.stock);
  if (payload.badge !== undefined) product.badge = payload.badge.trim();
  product.updatedAt = new Date().toISOString();

  return product;
};

export const deleteProduct = (productId) => {
  const index = store.products.findIndex((product) => product.id === productId);
  if (index === -1) {
    throw new Error('Product not found');
  }

  const [removed] = store.products.splice(index, 1);

  // Clean deleted product out of user carts
  Object.keys(store.carts).forEach((uid) => {
    store.carts[uid] = (store.carts[uid] || []).filter((item) => item.productId !== productId);
  });

  return removed;
};

/* ---------------- User-Specific Shopping Cart ---------------- */

const formatCartResponse = (cartItems) => {
  const enrichedItems = [];
  for (const item of cartItems) {
    const product = getProductById(item.productId);
    if (!product) continue;
    const quantity = Math.max(1, Math.min(item.quantity, Math.max(1, product.stock || 99)));
    enrichedItems.push({
      productId: product.id,
      name: product.name,
      category: product.category,
      price: Number(product.price),
      image: product.image,
      stock: product.stock,
      quantity,
      lineTotal: Number((Number(product.price) * quantity).toFixed(2))
    });
  }

  const subtotal = Number(
    enrichedItems.reduce((sum, item) => sum + item.lineTotal, 0).toFixed(2)
  );
  const shipping = enrichedItems.length === 0 ? 0 : subtotal >= 100 ? 0 : 8;
  const total = Number((subtotal + shipping).toFixed(2));
  const itemCount = enrichedItems.reduce((sum, item) => sum + item.quantity, 0);

  return {
    items: enrichedItems,
    itemCount,
    subtotal,
    shipping,
    total
  };
};

export const getUserCart = (userId) => {
  if (!store.carts[userId]) {
    store.carts[userId] = [];
  }
  return formatCartResponse(store.carts[userId]);
};

export const addToUserCart = (userId, productId, quantity = 1) => {
  const product = getProductById(productId);
  if (!product) {
    throw new Error('Product not found');
  }
  if (product.stock <= 0) {
    throw new Error('Product is currently out of stock');
  }

  if (!store.carts[userId]) {
    store.carts[userId] = [];
  }

  const qty = Math.max(1, Number(quantity) || 1);
  const existing = store.carts[userId].find((item) => item.productId === productId);

  if (existing) {
    existing.quantity = Math.min(product.stock, existing.quantity + qty);
  } else {
    store.carts[userId].push({
      productId,
      quantity: Math.min(product.stock, qty)
    });
  }

  return getUserCart(userId);
};

export const updateCartItemQty = (userId, productId, quantity) => {
  const product = getProductById(productId);
  if (!product) {
    throw new Error('Product not found');
  }

  if (!store.carts[userId]) {
    store.carts[userId] = [];
  }

  const parsedQty = Number(quantity);
  if (Number.isNaN(parsedQty) || parsedQty <= 0) {
    store.carts[userId] = store.carts[userId].filter((item) => item.productId !== productId);
    return getUserCart(userId);
  }

  const item = store.carts[userId].find((entry) => entry.productId === productId);
  if (!item) {
    throw new Error('Item not in cart');
  }

  item.quantity = Math.min(Math.max(1, Math.floor(parsedQty)), Math.max(1, product.stock));
  return getUserCart(userId);
};

export const removeFromUserCart = (userId, productId) => {
  if (!store.carts[userId]) {
    store.carts[userId] = [];
  }
  store.carts[userId] = store.carts[userId].filter((item) => item.productId !== productId);
  return getUserCart(userId);
};

export const clearUserCart = (userId) => {
  store.carts[userId] = [];
  return getUserCart(userId);
};

/* ---------------- Order Processing ---------------- */

export const createOrder = (userId, { customerDetails, deliveryAddress }) => {
  const cart = getUserCart(userId);
  if (!cart.items.length) {
    throw new Error('Your shopping cart is empty');
  }

  // Verify stock availability
  for (const item of cart.items) {
    const product = getProductById(item.productId);
    if (!product || product.stock < item.quantity) {
      throw new Error(`Insufficient stock for ${item.name}`);
    }
  }

  // Deduct stock
  for (const item of cart.items) {
    const product = getProductById(item.productId);
    product.stock = Math.max(0, product.stock - item.quantity);
  }

  const now = new Date().toISOString();
  const order = {
    id: `ORD-${1000 + store.orders.length + 1}`,
    userId,
    customerDetails: {
      fullName: customerDetails.fullName.trim(),
      email: customerDetails.email.trim(),
      phone: customerDetails.phone.trim()
    },
    deliveryAddress: {
      street: deliveryAddress.street.trim(),
      city: deliveryAddress.city.trim(),
      state: deliveryAddress.state.trim(),
      postalCode: deliveryAddress.postalCode.trim(),
      country: deliveryAddress.country.trim()
    },
    items: cart.items.map((item) => ({
      productId: item.productId,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image,
      lineTotal: item.lineTotal
    })),
    subtotal: cart.subtotal,
    shipping: cart.shipping,
    total: cart.total,
    status: 'Pending',
    statusHistory: [{ status: 'Pending', timestamp: now }],
    createdAt: now,
    updatedAt: now
  };

  store.orders.unshift(order);
  clearUserCart(userId);
  return order;
};

export const getUserOrders = (userId) =>
  store.orders.filter((order) => order.userId === userId);

export const getOrderById = (orderId) =>
  store.orders.find((order) => order.id === orderId);

export const getAllOrders = () => store.orders;

export const updateOrderStatus = (orderId, nextStatus) => {
  const order = getOrderById(orderId);
  if (!order) {
    throw new Error('Order not found');
  }

  const now = new Date().toISOString();
  order.status = nextStatus;
  order.updatedAt = now;
  order.statusHistory = order.statusHistory || [];
  order.statusHistory.push({ status: nextStatus, timestamp: now });
  return order;
};

/* ---------------- Admin User Management ---------------- */

export const getAllUsers = () => store.users.map(sanitizeUser);

export const updateUserByAdmin = (userId, payload, actingAdminId) => {
  const user = getUserById(userId);
  if (!user) {
    throw new Error('User not found');
  }

  if (userId === actingAdminId && payload.isActive === false) {
    throw new Error('You cannot deactivate your own admin account');
  }
  if (userId === actingAdminId && payload.role && payload.role !== 'admin') {
    throw new Error('You cannot remove your own admin role');
  }

  if (payload.name && typeof payload.name === 'string') {
    user.name = payload.name.trim();
  }
  if (payload.role && ['student', 'instructor', 'admin'].includes(payload.role)) {
    user.role = payload.role;
  }
  if (payload.isActive !== undefined) {
    user.isActive = Boolean(payload.isActive);
  }

  return sanitizeUser(user);
};

export const deleteUserByAdmin = (userId, actingAdminId) => {
  if (userId === actingAdminId) {
    throw new Error('You cannot delete your own admin account');
  }

  const index = store.users.findIndex((user) => user.id === userId);
  if (index === -1) {
    throw new Error('User not found');
  }

  const [removed] = store.users.splice(index, 1);
  delete store.carts[userId];
  return sanitizeUser(removed);
};
