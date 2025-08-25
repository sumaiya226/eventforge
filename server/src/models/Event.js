import mongoose from 'mongoose';
const ticketTypeSchema = new mongoose.Schema({
  name: String, price: Number, quantity: Number
}, { _id: false });

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  date: Date,
  venue: String,
  bannerUrl: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  ticketTypes: [ticketTypeSchema],
  isPublic: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});
export default mongoose.model('Event', eventSchema);
