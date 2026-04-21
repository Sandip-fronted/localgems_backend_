require('dotenv').config({ path: require('path').join(__dirname, '../../.env.example') })
const mongoose = require('mongoose')
const bcrypt   = require('bcryptjs')
const connectDB = require('./db')

const User    = require('../models/User')
const Talent  = require('../models/Talent')
const Event   = require('../models/Event')
const Booking = require('../models/Booking')
const Review  = require('../models/Review')
const Message = require('../models/Message')

const seed = async () => {
  await connectDB()

  // Clear all collections
  await Promise.all([
    User.deleteMany(), Talent.deleteMany(), Event.deleteMany(),
    Booking.deleteMany(), Review.deleteMany(), Message.deleteMany(),
  ])
  console.log('🗑  Cleared all collections')

  // ── Users ──────────────────────────────────────────────────────────────────
  const hashedPw = await bcrypt.hash('password123', 10)
  const users = await User.insertMany([
    { name: 'Anjali Kapoor', email: 'anjali@email.com', password: hashedPw, role: 'organizer', phone: '+91 98001 11111', location: 'Ahmedabad', status: 'active' },
    { name: 'Raj Patel',     email: 'raj@email.com',    password: hashedPw, role: 'user',      phone: '+91 98001 22222', location: 'Ahmedabad', status: 'active' },
    { name: 'Simran Kaur',   email: 'simran@email.com', password: hashedPw, role: 'talent',    phone: '+91 98001 33333', location: 'Ahmedabad', status: 'active' },
    { name: 'Vihan Desai',   email: 'vihan@email.com',  password: hashedPw, role: 'user',      phone: '+91 98001 44444', location: 'Ahmedabad', status: 'suspended' },
    { name: 'Neha Joshi',    email: 'neha@email.com',   password: hashedPw, role: 'organizer', phone: '+91 98001 55555', location: 'Ahmedabad', status: 'active' },
    { name: 'Admin User',    email: 'admin@localgems.in', password: hashedPw, role: 'admin',   phone: '+91 98001 00000', location: 'Ahmedabad', status: 'active' },
  ])
  console.log(`👥 Seeded ${users.length} users`)

  // ── Talents ────────────────────────────────────────────────────────────────
  const talents = await Talent.insertMany([
    { name: 'Priya Sharma',  skill: 'Classical Vocalist',         location: 'Ahmedabad', rating: 4.9, reviewCount: 34, availability: 'Weekends', level: 'Advanced',     budget: 2500, bio: 'Trained in Hindustani classical music with 12 years of experience. Performs at weddings, cultural events, and private concerts.', tags: ['Singer','Classical','Hindustani'], avatar: '🎤', color: '#E8D4BC', phone: '+91 98765 10001', email: 'priya@localgems.in', experience: '12 years', languages: ['Hindi','Gujarati','English'], portfolio: ['Saptak Music Festival 2023','State Cultural Award 2022','200+ Wedding Performances'] },
    { name: 'Rohan Mehta',   skill: 'Chess Coach',                location: 'Ahmedabad', rating: 4.7, reviewCount: 21, availability: 'Evenings', level: 'Intermediate', budget: 800,  bio: 'State-level chess player offering coaching for all ages. Specializes in opening theory, tactical puzzles, and endgame strategies.', tags: ['Chess','Coach','Sports'], avatar: '♟️', color: '#D4E8D4', phone: '+91 98765 10002', email: 'rohan@localgems.in', experience: '6 years', languages: ['Hindi','English'], portfolio: ['Gujarat State Chess Champion 2021','50+ Students Trained','FIDE Rated Player'] },
    { name: 'Leila Nair',    skill: 'Bharatanatyam Dancer',       location: 'Ahmedabad', rating: 5.0, reviewCount: 47, availability: 'Flexible', level: 'Advanced',     budget: 3500, bio: 'Award-winning Bharatanatyam performer trained under Guru Padma Subramaniam. Available for stage performances, arangetrams, and group workshops.', tags: ['Dance','Bharatanatyam','Classical'], avatar: '💃', color: '#E8D4E0', phone: '+91 98765 10003', email: 'leila@localgems.in', experience: '20 years', languages: ['Malayalam','Tamil','Hindi','English'], portfolio: ['Kalakshetra Performance 2023','National Dance Award','100+ Stage Performances'] },
    { name: 'Arjun Patel',   skill: 'Guitar & Songwriter',        location: 'Ahmedabad', rating: 4.6, reviewCount: 18, availability: 'Weekends', level: 'Intermediate', budget: 1500, bio: 'Independent musician blending folk and contemporary sounds. Experienced in live performances and studio recordings.', tags: ['Music','Guitar','Singer-Songwriter'], avatar: '🎸', color: '#D4DCE8', phone: '+91 98765 10004', email: 'arjun@localgems.in', experience: '8 years', languages: ['Gujarati','Hindi','English'], portfolio: ['2 Self-Produced EPs','Open Mic Champion 2022','50+ Live Performances'] },
    { name: 'Meera Joshi',   skill: 'Portrait Painter',           location: 'Ahmedabad', rating: 4.8, reviewCount: 29, availability: 'Weekdays', level: 'Advanced',     budget: 4000, bio: 'Fine arts graduate from MSU Baroda specializing in oil and watercolor portraits.', tags: ['Art','Painting','Visual Art'], avatar: '🎨', color: '#E8E4D4', phone: '+91 98765 10005', email: 'meera@localgems.in', experience: '10 years', languages: ['Gujarati','Hindi','English'], portfolio: ['MSU Baroda Gold Medal','Gallery Exhibitions x5','200+ Commissioned Works'] },
    { name: 'Kabir Singh',   skill: 'Basketball Trainer',         location: 'Ahmedabad', rating: 4.5, reviewCount: 13, availability: 'Mornings', level: 'Beginner',     budget: 600,  bio: 'Former state basketball player now coaching youth and adults.', tags: ['Sports','Basketball','Fitness'], avatar: '🏀', color: '#D4E8E4', phone: '+91 98765 10006', email: 'kabir@localgems.in', experience: '5 years', languages: ['Hindi','Punjabi','English'], portfolio: ['State Basketball Player','Youth Camp Organizer','100+ Students Coached'] },
    { name: 'Anjali Verma',  skill: 'Kathak Dancer & Choreographer', location: 'Ahmedabad', rating: 4.8, reviewCount: 22, availability: 'Evenings', level: 'Advanced', budget: 3000, bio: 'Classical Kathak dancer with 15 years of training under the Lucknow Gharana tradition.', tags: ['Dance','Kathak','Classical','Choreography'], avatar: '🩰', color: '#E8D4D4', phone: '+91 98765 10007', email: 'anjali@localgems.in', experience: '15 years', languages: ['Hindi','Urdu','English'], portfolio: ['Lucknow Gharana Disciple','Wedding Choreography x80','Film Background Dance'] },
    { name: 'Dev Kapoor',    skill: 'Comedy Magician',            location: 'Ahmedabad', rating: 4.7, reviewCount: 38, availability: 'Weekends', level: 'Advanced',     budget: 5000, bio: 'Professional comedy magician with 10+ years of experience. Specializes in close-up magic, stage illusions, and mentalism.', tags: ['Magic','Entertainment','Comedy'], avatar: '🪄', color: '#E4D4E8', phone: '+91 98765 10008', email: 'dev@localgems.in', experience: '10 years', languages: ['Hindi','Gujarati','English'], portfolio: ['Corporate Events x150','TV Appearances x3','International Magic Festival'] },
  ])
  console.log(`🌟 Seeded ${talents.length} talents`)

  // ── Events ─────────────────────────────────────────────────────────────────
  const events = await Event.insertMany([
    { title: 'Wedding Sangeet Performer',      skill: 'Singer / Dancer',    date: new Date('2025-04-20'), budget: 5000, location: 'Ahmedabad', organizer: users[0]._id, organizerName: 'Anjali Kapoor', status: 'open',        description: 'Looking for a talented performer for a 2-hour sangeet night. Prefer someone who can sing Bollywood classics.' },
    { title: 'Corporate Event Entertainer',    skill: 'Magician / Comedian', date: new Date('2025-03-30'), budget: 8000, location: 'Ahmedabad', organizer: users[4]._id, organizerName: 'TechCorp Ltd.',  status: 'open',        description: 'Annual company party needs a crowd-pleasing entertainer for 300+ employees.' },
    { title: 'School Art Workshop Facilitator',skill: 'Visual Artist',      date: new Date('2025-04-05'), budget: 2000, location: 'Ahmedabad', organizer: users[0]._id, organizerName: 'Sunrise Academy',status: 'in_progress', description: 'Teaching a 3-hour watercolor workshop for students aged 12–16.' },
    { title: 'Yoga & Fitness Instructor',      skill: 'Fitness / Yoga',     date: new Date('2025-06-01'), budget: 1200, location: 'Ahmedabad', organizer: users[4]._id, organizerName: 'Green Park Society', status: 'open',     description: 'Residential society looking for a morning yoga/fitness instructor.' },
  ])
  console.log(`📅 Seeded ${events.length} events`)

  // ── Bookings ───────────────────────────────────────────────────────────────
  const bookings = await Booking.insertMany([
    { bookingRef: 'BK001', talent: talents[0]._id, client: users[0]._id, clientName: 'Anjali Kapoor', eventDate: new Date('2025-04-20'), amount: 2500, status: 'confirmed', eventName: 'Wedding Sangeet',    notes: '2 hours performance, classic Bollywood' },
    { bookingRef: 'BK002', talent: talents[7]._id, client: users[4]._id, clientName: 'TechCorp Ltd.',  eventDate: new Date('2025-03-30'), amount: 5000, status: 'confirmed', eventName: 'Corporate Party',   notes: '45-min stage magic show' },
    { bookingRef: 'BK003', talent: talents[2]._id, client: users[4]._id, clientName: 'Neha Joshi',     eventDate: new Date('2025-04-12'), amount: 3500, status: 'pending',   eventName: 'Arangetram',         notes: 'Full ceremony performance' },
    { bookingRef: 'BK004', talent: talents[3]._id, client: users[1]._id, clientName: 'Raj Patel',      eventDate: new Date('2025-04-05'), amount: 1500, status: 'cancelled', eventName: 'Birthday Party',     notes: 'Acoustic set 1 hour' },
    { bookingRef: 'BK005', talent: talents[4]._id, client: users[2]._id, clientName: 'Simran Kaur',    eventDate: new Date('2025-04-18'), amount: 4000, status: 'confirmed', eventName: 'Portrait Commission',notes: 'Family portrait oil painting' },
    { bookingRef: 'BK006', talent: talents[1]._id, client: users[3]._id, clientName: 'Vihan Desai',    eventDate: new Date('2025-04-08'), amount: 800,  status: 'completed', eventName: 'Chess Coaching',     notes: '8-session package for beginner' },
  ])
  console.log(`📋 Seeded ${bookings.length} bookings`)

  // ── Reviews ────────────────────────────────────────────────────────────────
  const reviews = await Review.insertMany([
    { talent: talents[0]._id, reviewer: users[0]._id, reviewerName: 'Anjali Kapoor', reviewerAvatar: '👩', rating: 5, text: 'Priya was absolutely mesmerizing! Professional, punctual, and incredibly talented.', eventName: 'Wedding Sangeet' },
    { talent: talents[0]._id, reviewer: users[4]._id, reviewerName: 'Neha Joshi',    reviewerAvatar: '👩', rating: 5, text: "Outstanding performance at our cultural event. Priya's voice is divine.", eventName: 'Cultural Event' },
    { talent: talents[2]._id, reviewer: users[2]._id, reviewerName: 'Simran Kaur',   reviewerAvatar: '👩', rating: 5, text: 'Leila is a true artist. Her Bharatanatyam was so graceful and expressive.', eventName: 'Stage Performance' },
    { talent: talents[7]._id, reviewer: users[1]._id, reviewerName: 'Raj Patel',     reviewerAvatar: '👨', rating: 5, text: 'Dev had the entire office cracking up! Best corporate event ever.', eventName: 'Corporate Party' },
    { talent: talents[4]._id, reviewer: users[0]._id, reviewerName: 'Anjali Kapoor', reviewerAvatar: '👩', rating: 4, text: "Meera's portrait captured our family perfectly. Took a bit longer but worth every rupee.", eventName: 'Family Portrait' },
    { talent: talents[3]._id, reviewer: users[4]._id, reviewerName: 'Neha Joshi',    reviewerAvatar: '👩', rating: 5, text: "Arjun's original compositions were soul-touching.", eventName: 'Birthday Party' },
    { talent: talents[1]._id, reviewer: users[3]._id, reviewerName: 'Vihan Desai',   reviewerAvatar: '👨', rating: 4, text: 'Rohan is patient and explains concepts clearly.', eventName: 'Chess Coaching' },
    { talent: talents[6]._id, reviewer: users[1]._id, reviewerName: 'Raj Patel',     reviewerAvatar: '👨', rating: 5, text: "Anjali's Kathak choreography was breathtaking.", eventName: 'Wedding' },
  ])
  console.log(`⭐ Seeded ${reviews.length} reviews`)

  console.log('\n✅ Database seeded successfully!')
  console.log('🔑 Login with any seeded user: password = password123')
  console.log('👑 Admin email: admin@localgems.in')
  process.exit(0)
}

seed().catch(err => { console.error(err); process.exit(1) })
