import { Router } from 'express';
import { body } from 'express-validator';
import { register, login } from '../controllers/auth.js';
const r = Router();
r.post('/register', [
  body('name').notEmpty(),
  body('email').isEmail(),
  body('password').isLength({min:8}).matches(/[A-Z]/).matches(/[a-z]/).matches(/[0-9]/).matches(/[^A-Za-z0-9]/)
], register);
r.post('/login', login);
export default r;
