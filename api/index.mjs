import { registerAppRoutes } from '../backend/src/app.js';

const app = registerAppRoutes();
app.set('trust proxy', 1);
export default app;
