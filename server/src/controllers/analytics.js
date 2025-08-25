import Event from '../models/Event.js';
import Order from '../models/Order.js';
import Ticket from '../models/Ticket.js';

export const organizerAnalytics = async (req,res)=>{
  const events = await Event.find({ createdBy: req.params.id });
  const ids = events.map(e=>e._id);
  const orders = await Order.find({ event: { $in: ids }, status: 'paid' });
  const revenue = orders.reduce((s,o)=> s+o.amount, 0);
  const tickets = await Ticket.find({ event: { $in: ids } });
  res.json({ events: events.length, revenue, tickets: tickets.length });
};
