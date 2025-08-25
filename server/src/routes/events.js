import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { createEvent, listEvents, getEvent } from '../controllers/events.js';
const r = Router();
r.post('/', auth(['organizer','admin']), createEvent);
r.get('/', listEvents);
r.get('/:id', getEvent);
export default r;
