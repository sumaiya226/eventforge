import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import User from '../models/User.js';
const r = Router();
r.get('/me', auth(['admin','organizer','vendor','attendee']), async (req,res)=>{
  const u = await User.findById(req.user.id).select('-passwordHash');
  res.json(u);
});
export default r;
