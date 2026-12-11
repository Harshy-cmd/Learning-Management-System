import dotenv from 'dotenv';
import { startServer } from './app.js';

dotenv.config();

startServer(process.env.PORT || 5000);
