import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { issueTicket, verifyTicket, myTickets } from '../controllers/tickets.js';
const r = Router();
r.post('/issue', auth(['attendee','organizer','admin']), issueTicket);
r.post('/verify', auth(['organizer','admin']), verifyTicket);
r.get('/mine', auth(['attendee','organizer','admin']), myTickets);
export default r;
