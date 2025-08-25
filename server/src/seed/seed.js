import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Event from '../models/Event.js';

dotenv.config({ path: '.env' });

async function run(){
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/eventforge_v2');
  await User.deleteMany({ email: { $in: ['admin@forge.dev','org@forge.dev','attendee@forge.dev'] } });
  await Event.deleteMany({ title: { $in: ['Forge Summit','Campus Gala'] } });

  const admin = await User.create({ name:'Admin', email:'admin@forge.dev', passwordHash: await bcrypt.hash('Admin@123',10), role:'admin' });
  const org = await User.create({ name:'Organizer', email:'org@forge.dev', passwordHash: await bcrypt.hash('Org@1234',10), role:'organizer' });
  const att = await User.create({ name:'Attendee', email:'attendee@forge.dev', passwordHash: await bcrypt.hash('Attendee@123',10), role:'attendee' });

  await Event.create({
    title: 'Forge Summit', description: 'Summit for creators.',
    date: new Date(Date.now()+1000*60*60*24*20), venue: 'City Center',
    bannerUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1600',
    createdBy: org._id,
    ticketTypes: [{ name:'Early Bird', price:599, quantity:100 }, { name:'Regular', price:999, quantity:300 }],
    isPublic: true
  });

  await Event.create({
    title: 'Campus Gala', description: 'Cultural fest with music.',
    date: new Date(Date.now()+1000*60*60*24*40), venue: 'Main Grounds',
    bannerUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1600',
    createdBy: org._id,
    ticketTypes: [{ name:'Student', price:199, quantity:1000 }, { name:'General', price:399, quantity:500 }],
    isPublic: true
  });

  console.log('Seeded ✔');
  process.exit(0);
}
run().catch(e=>{ console.error(e); process.exit(1); });
