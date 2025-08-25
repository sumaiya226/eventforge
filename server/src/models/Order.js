import mongoose from 'mongoose';
const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event' },
  ticketType: String,
  amount: Number,
  status: { type: String, enum: ['created','paid','failed'], default: 'paid' },
  createdAt: { type: Date, default: Date.now }
});
export default mongoose.model('Order', orderSchema);
