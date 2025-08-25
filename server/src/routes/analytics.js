import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { organizerAnalytics } from '../controllers/analytics.js';
const r = Router();
r.get('/organizer/:id', auth(['organizer','admin']), organizerAnalytics);
export default r;
