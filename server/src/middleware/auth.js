import jwt from 'jsonwebtoken';
export const auth = (roles=[]) => (req,res,next)=>{
  try {
    const header = req.headers.authorization || '';
    const token = header.replace('Bearer ', '');
    if(!token) return res.status(401).json({ message: 'No token' });
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload;
    if (roles.length && !roles.includes(payload.role)) return res.status(403).json({ message: 'Forbidden' });
    next();
  } catch(e){ return res.status(401).json({ message: 'Invalid token' }); }
};
