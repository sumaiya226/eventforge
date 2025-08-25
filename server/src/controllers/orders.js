import Order from '../models/Order.js';
import Event from '../models/Event.js';

export const mockConfirm = async (req,res)=>{
  const { eventId, ticketType } = req.body;
  const evt = await Event.findById(eventId);
  if (!evt) return res.status(404).json({ message: 'Event not found' });
  const tt = evt.ticketTypes.find(t => t.name === ticketType);
  if (!tt) return res.status(400).json({ message: 'Invalid ticket type' });
  const order = await Order.create({ user: req.user.id, event: evt._id, ticketType, amount: tt.price, status: 'paid' });
  res.json({ orderId: order._id, status: 'paid' });
};
