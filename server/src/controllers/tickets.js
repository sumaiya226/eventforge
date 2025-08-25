import QRCode from 'qrcode';
import Ticket from '../models/Ticket.js';
import Order from '../models/Order.js';

export const issueTicket = async (req,res)=>{
  const { orderId } = req.body;
  const ord = await Order.findById(orderId);
  if (!ord || ord.status !== 'paid') return res.status(400).json({ message: 'Invalid order' });
  const payload = JSON.stringify({ orderId, userId: req.user.id, eventId: String(ord.event) });
  const qrData = await QRCode.toDataURL(payload);
  const ticket = await Ticket.create({ event: ord.event, user: req.user.id, ticketType: ord.ticketType, qrData });
  res.json(ticket);
};

export const verifyTicket = async (req,res)=>{
  const { ticketId } = req.body;
  const t = await Ticket.findById(ticketId);
  if (!t) return res.status(404).json({ message: 'Ticket not found' });
  if (t.checkedIn) return res.json({ valid:false, message:'Already checked in' });
  t.checkedIn = true; await t.save();
  res.json({ valid:true, ticket:t });
};

export const myTickets = async (req,res)=>{
  const list = await Ticket.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(list);
};
