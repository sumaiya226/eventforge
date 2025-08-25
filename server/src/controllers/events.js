import Event from '../models/Event.js';

export const createEvent = async (req,res)=>{
  const evt = await Event.create({ ...req.body, createdBy: req.user.id });
  res.json(evt);
};

export const listEvents = async (_req,res)=>{
  const events = await Event.find().sort({ date: 1 }).limit(500);
  res.json(events);
};

export const getEvent = async (req,res)=>{
  const evt = await Event.findById(req.params.id);
  if(!evt) return res.status(404).json({ message: 'Not found' });
  res.json(evt);
};
