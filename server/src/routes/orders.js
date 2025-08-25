import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { mockConfirm } from '../controllers/orders.js';
const r = Router();
r.post('/mock/confirm', auth(['attendee','organizer','admin']), mockConfirm);
export default r;
