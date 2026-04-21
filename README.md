# 💎 LocalGems — Backend API

REST API built with **Node.js + Express + MongoDB (Mongoose)**.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env
# Edit .env — set MONGO_URI and JWT_SECRET

# 3. Seed the database with sample data
npm run seed

# 4. Start development server
npm run dev
```

API runs on **http://localhost:5000**

---

## Project Structure

```
src/
├── server.js               # Express app + route mounting
├── config/
│   ├── db.js               # MongoDB connection
│   └── seed.js             # Database seeder
├── models/
│   ├── User.js             # User schema (bcrypt, roles)
│   ├── Talent.js           # Talent profiles
│   ├── Event.js            # Event requests
│   ├── Booking.js          # Bookings (auto-ref)
│   ├── Review.js           # Reviews (auto avg-rating)
│   └── Message.js          # Chat messages (thread-based)
├── controllers/
│   ├── authController.js   # Register, login, profile
│   ├── talentController.js # CRUD + filter/search
│   ├── bookingController.js# Create, cancel, admin status
│   ├── reviewController.js # Create, approve, delete
│   ├── eventController.js  # CRUD + apply
│   ├── messageController.js# Send, inbox, thread, unread
│   └── userController.js   # Admin user management + stats
├── routes/
│   ├── authRoutes.js
│   ├── talentRoutes.js
│   ├── bookingRoutes.js
│   ├── reviewRoutes.js
│   ├── eventRoutes.js
│   ├── messageRoutes.js
│   └── userRoutes.js
└── middleware/
    ├── auth.js             # JWT protect + role authorize
    └── error.js            # Global error handler
```

---

## API Reference

### Auth  `/api/auth`
| Method | Endpoint              | Access  | Description          |
|--------|-----------------------|---------|----------------------|
| POST   | `/register`           | Public  | Register new user    |
| POST   | `/login`              | Public  | Login, get JWT       |
| GET    | `/me`                 | Private | Get current user     |
| PUT    | `/me`                 | Private | Update profile       |
| PUT    | `/change-password`    | Private | Change password      |

### Talents  `/api/talents`
| Method | Endpoint              | Access         | Description                     |
|--------|-----------------------|----------------|---------------------------------|
| GET    | `/`                   | Public         | List all (search, filter, page) |
| GET    | `/:id`                | Public         | Get single talent               |
| GET    | `/:id/reviews`        | Public         | Get talent's reviews            |
| POST   | `/`                   | Admin/Talent   | Create talent profile           |
| PUT    | `/:id`                | Admin/Talent   | Update talent profile           |
| DELETE | `/:id`                | Admin          | Deactivate talent               |

### Bookings  `/api/bookings`
| Method | Endpoint              | Access  | Description              |
|--------|-----------------------|---------|--------------------------|
| POST   | `/`                   | Private | Create booking           |
| GET    | `/my`                 | Private | My bookings (filterable) |
| GET    | `/:id`                | Private | Single booking detail    |
| PUT    | `/:id/cancel`         | Private | Cancel my booking        |
| GET    | `/`                   | Admin   | All bookings             |
| PUT    | `/:id/status`         | Admin   | Update booking status    |

### Reviews  `/api/reviews`
| Method | Endpoint              | Access  | Description         |
|--------|-----------------------|---------|---------------------|
| POST   | `/`                   | Private | Submit review       |
| GET    | `/`                   | Admin   | All reviews         |
| PUT    | `/:id/approve`        | Admin   | Approve/unapprove   |
| DELETE | `/:id`                | Admin   | Delete review       |

### Events  `/api/events`
| Method | Endpoint              | Access          | Description        |
|--------|-----------------------|-----------------|--------------------|
| GET    | `/`                   | Public          | List all events    |
| GET    | `/:id`                | Public          | Single event       |
| POST   | `/`                   | Organizer/Admin | Create event       |
| POST   | `/:id/apply`          | Private         | Apply to event     |
| PUT    | `/:id/status`         | Admin           | Update status      |
| DELETE | `/:id`                | Admin           | Delete event       |

### Messages  `/api/messages`
| Method | Endpoint              | Access  | Description               |
|--------|-----------------------|---------|---------------------------|
| POST   | `/`                   | Private | Send message              |
| GET    | `/inbox`              | Private | All conversation threads  |
| GET    | `/unread-count`       | Private | Unread message count      |
| GET    | `/thread/:userId`     | Private | Thread with a user        |

### Users  `/api/users`  _(Admin only)_
| Method | Endpoint              | Access | Description           |
|--------|-----------------------|--------|-----------------------|
| GET    | `/stats`              | Admin  | Dashboard statistics  |
| GET    | `/`                   | Admin  | All users             |
| GET    | `/:id`                | Admin  | Single user           |
| PUT    | `/:id/status`         | Admin  | Suspend / reinstate   |
| DELETE | `/:id`                | Admin  | Delete user           |

---

## Seeded Credentials

After running `npm run seed`, log in with any of these:

| Email                  | Password      | Role      |
|------------------------|---------------|-----------|
| admin@localgems.in     | password123   | admin     |
| anjali@email.com       | password123   | organizer |
| raj@email.com          | password123   | user      |
| simran@email.com       | password123   | talent    |
| neha@email.com         | password123   | organizer |

---

## Auth Header

All protected routes require:
```
Authorization: Bearer <token>
```
