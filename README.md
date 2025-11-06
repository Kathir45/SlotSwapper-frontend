# 🔄 SlotSwapper - Peer-to-Peer Time-Slot Scheduling Application# SlotSwapper - Peer-to-Peer Time-Slot Scheduling Application# 🔄 SlotSwapper



A comprehensive full-stack application that allows users to swap calendar time slots with each other in a peer-to-peer fashion, featuring real-time notifications, smart matching algorithms, and team collaboration.



[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)> A comprehensive full-stack application for swapping calendar time slots between users with real-time notifications, smart matching, and team collaboration features.A peer-to-peer time-slot scheduling application that allows users to swap their busy time slots with other users.

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)

[![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)

[![Express](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)](https://expressjs.com/)

[![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)](https://www.prisma.io/)[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)## 📋 Table of Contents

[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)

---

[![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)- [Overview](#overview)

## 📋 Live Preview
[Live Link](https://slot-swapper-k.vercel.app)

## 📋 Table of Contents

[![Express](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)](https://expressjs.com/)- [Features](#features)

- [Overview](#-overview)

- [Design Choices](#-design-choices)[![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)](https://www.prisma.io/)- [Tech Stack](#tech-stack)

- [Features](#-features)

- [Technology Stack](#-technology-stack)[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)- [Architecture & Design Decisions](#architecture--design-decisions)

- [Project Setup](#-project-setup)

- [API Documentation](#-api-documentation)- [Getting Started](#getting-started)

- [Database Schema](#-database-schema)

- [Assumptions & Challenges](#-assumptions--challenges)---  - [Prerequisites](#prerequisites)

- [Future Enhancements](#-future-enhancements)

  - [Installation](#installation)

---

## 📋 Table of Contents  - [Running with Docker](#running-with-docker)

## 🎯 Overview

  - [Running Locally](#running-locally)

**SlotSwapper** is a full-stack web application that enables users to manage their calendar events and swap time slots with other users. The application provides a marketplace where users can browse available slots, send swap requests, and execute swaps through atomic database transactions ensuring complete data integrity.

- [Overview](#-overview)- [API Documentation](#api-documentation)

### Key Features

- [Features](#-features)- [Project Structure](#project-structure)

- 🔐 **Secure Authentication** - JWT-based with bcrypt password hashing

- 📅 **Event Management** - Full CRUD operations with status tracking (BUSY, SWAPPABLE, SWAP_PENDING)- [Technology Stack](#-technology-stack)- [Assumptions & Challenges](#assumptions--challenges)

- 🔄 **Atomic Swap Transactions** - Database transactions ensure data consistency

- ⚡ **Real-time Notifications** - Socket.io powered instant updates- [Architecture](#-architecture)

- 🎯 **Smart Matching** - AI algorithm recommends optimal swap partners

- 🏆 **Trust Score System** - Reputation-based user ranking- [Getting Started](#-getting-started)## 🎯 Overview

- 👥 **Team Collaboration** - Role-based team management

- 📧 **Email Notifications** - Resend API integration- [Deployment](#-deployment)

- 🔗 **Google Calendar Sync** - OAuth 2.0 two-way synchronization

- 🔄 **Multi-Party Swaps** - Graph algorithm detects circular swap chains- [API Documentation](#-api-documentation)SlotSwapper is a full-stack web application that enables users to:

- 📱 **Responsive Design** - Mobile-first UI/UX

- [Database Schema](#-database-schema)- Manage their calendar events/time slots

---

- [Project Structure](#-project-structure)- Mark busy slots as "swappable"

## 🏗️ Design Choices

- [Learning Outcomes](#-learning-outcomes)- Browse other users' swappable slots in a marketplace

### Architecture Decisions

- [Future Enhancements](#-future-enhancements)- Request to swap their slots with others

#### 1. **Database Design**

- **PostgreSQL with Prisma ORM**: Chosen for type safety, automatic migrations, and excellent TypeScript integration- [License](#-license)- Accept or reject incoming swap requests

- **NeonDB (Serverless)**: Selected for auto-scaling, connection pooling, and zero cold starts

- **UUID Primary Keys**: Better security and distributed system compatibility than auto-incrementing integers- Automatically exchange slot ownership upon acceptance

- **Cascading Deletes**: Ensures referential integrity when users or events are removed

- **Strategic Indexing**: Added indexes on frequently queried fields (userId, status, timestamps)---



#### 2. **Swap Transaction Logic**## ✨ Features

- **Atomic Transactions**: Used Prisma `$transaction` to ensure all-or-nothing swap execution:

  ```typescript## 🌟 Overview

  // Pseudo-code of swap logic

  await prisma.$transaction([### Core Features

    // 1. Swap event ownership

    updateEvent(requestedSlot, { userId: requester.id }),**SlotSwapper** is a production-ready, full-stack web application that enables users to swap calendar time slots with each other in a peer-to-peer fashion. Built with modern technologies and best practices, it demonstrates comprehensive full-stack development skills from database design to deployment.- ✅ **User Authentication**: JWT-based signup and login system

    updateEvent(offeredSlot, { userId: receiver.id }),

    // 2. Update both to BUSY status- ✅ **Event Management**: Full CRUD operations for calendar events

    updateEvent(requestedSlot, { status: 'BUSY' }),

    updateEvent(offeredSlot, { status: 'BUSY' }),### Key Highlights- ✅ **Swappable Slots**: Toggle events between BUSY and SWAPPABLE status

    // 3. Update trust scores

    updateUser(requester, { trustScore: newScore }),- ✅ **Marketplace**: Browse all available swappable slots from other users

    updateUser(receiver, { trustScore: newScore }),

    // 4. Mark swap as ACCEPTED- 🔐 **Secure Authentication** - JWT-based authentication with bcrypt password hashing- ✅ **Swap Requests**: Send swap requests offering your slot for another

    updateSwapRequest(swapId, { status: 'ACCEPTED' })

  ]);- 📅 **Smart Calendar Management** - Interactive calendar with drag-and-drop support- ✅ **Request Management**: Accept or reject incoming swap requests

  ```

- **Status Locking**: When a swap request is created, both slots immediately move to `SWAP_PENDING` to prevent race conditions- 🔄 **Atomic Swap Transactions** - Database transactions ensure data integrity- ✅ **Atomic Transactions**: Database transactions ensure data integrity during swaps

- **Rollback on Failure**: Any error in the transaction chain causes complete rollback

- ⚡ **Real-time Notifications** - Socket.io powered instant updates- ✅ **State Management**: Automatic slot locking during pending swaps

#### 3. **Frontend Architecture**

- **React Context API**: Chosen over Redux for simpler state management appropriate for app size- 🎯 **AI-Powered Matching** - Smart algorithm recommends best swap partners- ✅ **Protected Routes**: Frontend route guards for authenticated users

- **TypeScript Strict Mode**: Enforces type safety and reduces runtime errors

- **Component Composition**: Reusable components (Modal, Toast, ConfirmDialog) reduce code duplication- 🏆 **Trust Score System** - Reputation system to encourage reliable behavior

- **Optimistic UI Updates**: Immediate feedback before server confirmation improves UX

- 👥 **Team Collaboration** - Create teams and schedule group events### Technical Features

#### 4. **Real-time Communication**

- **Socket.io vs Native WebSockets**: Socket.io provides automatic reconnection, fallback to polling, and room/namespace support- 📧 **Email Notifications** - Beautiful HTML email templates- ✅ TypeScript on both frontend and backend

- **JWT Authentication for Sockets**: Ensures secure WebSocket connections

- **Targeted Broadcasting**: Uses Socket.io rooms to send notifications only to relevant users- 🔗 **Google Calendar Sync** - Two-way synchronization with Google Calendar- ✅ RESTful API design



#### 5. **Security Measures**- 🔄 **Multi-Party Swaps** - Detect and execute circular swap chains- ✅ Database migrations with Prisma

- **Password Hashing**: bcrypt with 10 salt rounds (industry standard)

- **JWT Expiration**: 7-day token expiry balances security and UX- 📱 **Mobile Responsive** - Works seamlessly on all devices- ✅ Input validation with express-validator

- **Input Validation**: express-validator on backend, TypeScript on frontend

- **CORS Configuration**: Environment-specific allowed origins- 🚀 **Production Deployed** - Live on Vercel + Render + NeonDB- ✅ Responsive UI design

- **SQL Injection Prevention**: Prisma's parameterized queries

- ✅ Docker containerization

#### 6. **Scalability Considerations**

- **Stateless Backend**: Enables horizontal scaling across multiple servers---- ✅ Error handling and user feedback

- **Database Connection Pooling**: Prisma manages connections efficiently

- **Serverless Database**: NeonDB auto-scales based on demand

- **CDN Deployment**: Frontend on Vercel Edge Network for global distribution

## ✨ Features## 🛠 Tech Stack

---



## ✨ Features

### Core Features### Backend

### Core Features (Assignment Requirements)

- **Runtime**: Node.js with TypeScript

#### 1. **User Authentication** ✅

- User registration with email and password#### 1. **User Authentication** ✅- **Framework**: Express.js

- JWT token-based authentication

- Protected API routes with middleware- Sign up with name, email, and password- **Database**: PostgreSQL (NeonDB - Serverless)

- Secure password storage with bcrypt hashing

- Login with JWT token generation- **ORM**: Prisma

#### 2. **Event/Slot Management** ✅

- Create, Read, Update, Delete calendar events- Protected routes with middleware- **Authentication**: JWT (jsonwebtoken)

- Event properties: `title`, `startTime`, `endTime`, `status`, `description`

- Three status types:- Password encryption with bcrypt- **Password Hashing**: bcryptjs

  - **BUSY**: Not available for swapping

  - **SWAPPABLE**: Available for swap requests- Automatic token refresh- **Validation**: express-validator

  - **SWAP_PENDING**: Currently in an active swap negotiation

- Toggle swappable status with one click



#### 3. **Swap Request System** ✅#### 2. **Calendar & Event Management** ✅### Frontend

- **Browse Marketplace**: View all SWAPPABLE slots from other users

- **Create Swap Request**: Offer your slot in exchange for another user's slot- Create, read, update, delete events- **Framework**: React 18 with TypeScript

- **Automatic Locking**: Both slots become SWAP_PENDING immediately

- **Accept/Reject Requests**: Receiver can approve or decline swaps- Event fields: title, startTime, endTime, status, description- **Build Tool**: Vite

- **Atomic Execution**: On acceptance:

  - Event ownership swaps between users- Three status types:- **Routing**: React Router v6

  - Both events become BUSY

  - Trust scores update  - 🔵 **BUSY** - Not available for swapping- **HTTP Client**: Axios

  - Email and real-time notifications sent

  - Transaction ensures all succeed or all fail  - 🟢 **SWAPPABLE** - Available for swap requests- **Styling**: CSS3 (Custom styles)



#### 4. **Frontend Interface** ✅  - 🟠 **SWAP_PENDING** - Currently in negotiation

- **Dashboard**: Manage your events, toggle swappable status, export data

- **Marketplace**: Browse available slots with smart recommendations- Toggle swappable status with one click### DevOps

- **Swap Requests**: View incoming/outgoing requests with accept/reject actions

- **Calendar View**: Interactive calendar with color-coded events- Interactive calendar view (month/week/day/agenda)- **Containerization**: Docker & Docker Compose

- **Profile Page**: View statistics and trust score

- **Responsive Design**: Mobile-first with hamburger navigation- Color-coded events by status- **Database Migrations**: Prisma Migrate



### Bonus Features- Export events (CSV, JSON, ICS formats)



#### 5. **Real-time Notifications** 🔔## 🏗 Architecture & Design Decisions

- Socket.io WebSocket connection

- Instant notification of swap requests#### 3. **Swap Request System** ✅

- Browser push notifications (with permission)

- Notification center dropdown- Browse all available swappable slots in marketplace### Database Schema Design

- Auto-reconnection on network drops

- Send swap requests to other users

#### 6. **Email Notifications** 📧

- Resend API integration (3,000 free emails/month)- Automatic status locking to prevent double-booking**Three main entities**:

- Beautiful HTML templates for:

  - New swap request received- Accept/Reject swap requests with custom dialogs1. **User**: Stores user credentials and profile information

  - Swap accepted

  - Swap rejected- Atomic transaction for swap execution:2. **Event**: Calendar events/slots with status tracking

- Error handling with retry logic

  - Swap event ownership3. **SwapRequest**: Records of swap requests between users

#### 7. **Trust Score System** 🏆

- **Algorithm**:   - Update both events to BUSY status

  - 70% completion rate

  - 20% activity bonus  - Update trust scores**Key Design Decisions**:

  - 10% rejection penalty

- Score range: 0-100  - Send notifications- Used UUID for all primary keys for better security and distributed system compatibility

- Color-coded badges (Excellent, Good, Fair, Poor, Very Poor)

- Leaderboard ranking  - All or nothing (rollback on failure)- Implemented cascading deletes to maintain referential integrity

- Displayed on profiles and marketplace listings

- Email notifications for all swap events- Added database indexes on frequently queried fields (userId, status)

#### 8. **Smart Matching Algorithm** 🎯

- Scores potential swaps 0-100 based on:- Real-time Socket.io notifications- Used enums for status fields to ensure data consistency

  - Time compatibility (35%)

  - Trust score match (30%)

  - Swap history together (20%)

  - Activity level (15%)#### 4. **Professional UI/UX** ✅### Swap Logic Implementation

- Visual match scores with circular progress bars

- Explains reasoning for each recommendation- Clean, minimal design with neutral colors



#### 9. **Google Calendar Integration** 📅- Responsive layout (mobile, tablet, desktop)The core swap functionality uses **database transactions** to ensure atomicity:

- OAuth 2.0 authentication

- Two-way synchronization- Custom modal system with animations

- Batch import from Google Calendar

- Export individual events- Toast notifications (success, error, warning, info)**Creating a Swap Request**:

- Auto-refresh tokens

- Confirm dialogs replacing browser alerts1. Validate both slots exist and are SWAPPABLE

#### 10. **Multi-Party Swaps** 🔄

- DFS-based cycle detection algorithm- Loading states and skeleton screens2. Create SwapRequest record

- Detects 3+ person circular swap chains

- All participants must accept- Empty states with friendly messages3. Update both slots to SWAP_PENDING status

- Bonus trust score for multi-party swaps

- 48-hour expiration with cleanup- Hamburger menu for mobile navigation4. All operations wrapped in a transaction (rollback if any fails)



#### 11. **Team Features** 👥- ARIA labels for accessibility

- Create and manage teams

- Role-based permissions (OWNER, ADMIN, MEMBER)- Keyboard navigation support**Accepting a Swap**:

- Add/remove members by email

- Team-wide events1. Verify request is PENDING

- Shared calendar view

### Bonus Features (12 Additional Features)2. Swap the userId (ownership) of both events

#### 12. **Additional Features**

- Swap history with filtering and search3. Update both events to BUSY status

- Event export (CSV, JSON, ICS)

- Pending request count badge#### 5. **Request Count Badge** ✅4. Mark request as ACCEPTED

- Interactive calendar (React Big Calendar)

- User profile with statistics- Live notification count in navigation5. All operations atomic via transaction

- Custom modal/toast/confirm dialog system

- Auto-updates every 30 seconds

---

- Visual indicator for pending requests**Rejecting a Swap**:

## 🛠️ Technology Stack

- Mobile-responsive design1. Verify request is PENDING

### Backend

- **Runtime**: Node.js 18+2. Revert both slots to SWAPPABLE status

- **Framework**: Express.js 4.18

- **Language**: TypeScript 5.2#### 6. **Swap History Page** ✅3. Mark request as REJECTED

- **Database ORM**: Prisma 6.18

- **Database**: PostgreSQL 16 (NeonDB Serverless)- Complete history of all swap requests

- **Authentication**: JWT (jsonwebtoken 9.0)

- **Password Hashing**: bcryptjs 2.4- Filter by status (pending, accepted, rejected)### Frontend Architecture

- **Real-time**: Socket.io 4.x

- **Email**: Resend API- Search by title or username

- **Validation**: express-validator 7.0

- **External APIs**: Google Calendar API (googleapis)- Statistics dashboard:- **Context API** for global authentication state



### Frontend  - Total swaps, accepted, rejected, pending- **Protected Routes** using React Router

- **Framework**: React 18.2

- **Language**: TypeScript 5.2  - Success rate calculation- **Optimistic UI updates** after successful API calls

- **Build Tool**: Vite 5.0.8

- **Routing**: React Router v6  - Visual progress indicators- **Modal patterns** for user interactions

- **State Management**: React Context API

- **HTTP Client**: Fetch API- **Component-based architecture** with separation of concerns

- **Real-time**: Socket.io Client

- **Calendar**: React Big Calendar#### 7. **Email Notifications** ✅

- **Styling**: Custom CSS

- **Service**: Resend API (3,000 free emails/month)### Security Considerations

### DevOps

- **Version Control**: Git + GitHub- **Beautiful HTML Templates**:

- **Frontend Hosting**: Vercel

- **Backend Hosting**: Render  - New swap request received- Password hashing with bcrypt (10 rounds)

- **Database Hosting**: NeonDB

- **Containerization**: Docker + Docker Compose  - Swap request accepted- JWT tokens with 7-day expiration



---  - Swap request rejected- Bearer token authentication on all protected routes



## 🚀 Project Setup- **Features**:- Input validation on both frontend and backend



### Prerequisites  - Error handling and retry logic- SQL injection prevention via Prisma parameterized queries



- **Node.js**: v18.0.0 or higher  - Detailed logging- XSS protection through React's built-in escaping

- **npm**: v9.0.0 or higher

- **NeonDB Account**: Free tier at https://neon.tech  - Fallback for failures

- **Git**: Latest version

## 🚀 Getting Started

### Step-by-Step Setup Instructions

#### 8. **User Profile Page** ✅

#### 1. Clone the Repository

- View and edit account information### Prerequisites

```bash

git clone https://github.com/YOUR-USERNAME/ServiceHive.git- Change password functionality

cd ServiceHive

```- User statistics:- Node.js 18+ and npm



#### 2. Set Up NeonDB Database  - Total events created- NeonDB account (free tier available at https://neon.tech)



1. Go to https://neon.tech and create a free account  - Total swaps (pending, completed, rejected)- Git

2. Create a new project

3. Copy your connection strings:  - Success rate percentage

   - **Pooled connection** (includes `-pooler` in hostname)

   - **Direct connection** (without `-pooler`)  - Trust score with visual badge### Installation

4. Keep these for the next step

- Avatar placeholder with initials

#### 3. Backend Setup

- Professional card layout1. **Clone the repository**:

```bash

# Navigate to backend directory```bash

cd backend

#### 9. **Export Events Feature** ✅git clone <repository-url>

# Install dependencies

npm install- **CSV Export** - Spreadsheet-compatible formatcd ServiceHive



# Set up environment variables- **JSON Export** - Machine-readable data```

cp .env.example .env

- **ICS Export** - Import to Google Calendar, Outlook, Apple Calendar

# Edit .env file with your actual values:

# - DATABASE_URL: Your NeonDB pooled connection string- One-click download from Dashboard2. **Set up NeonDB Database**:

# - DIRECT_URL: Your NeonDB direct connection string

# - JWT_SECRET: Any random secret string (e.g., openssl rand -base64 32)- Includes all event details and metadata   - Create a free account at https://neon.tech

# - RESEND_API_KEY: Get from https://resend.com (optional for email)

# - GOOGLE_CLIENT_ID & SECRET: Get from Google Cloud Console (optional)   - Create a new project



# Generate Prisma client#### 10. **Calendar View** ✅   - Copy your connection strings (both pooled and direct)

npx prisma generate

- **Library**: React Big Calendar   - See detailed instructions in `NEONDB_SETUP.md`

# Run database migrations

npx prisma migrate deploy- Interactive month/week/day/agenda views



# Build TypeScript- Drag & drop support3. **Set up environment variables**:

npm run build

- Color-coded events by status:

# Start development server

npm run dev  - BUSY: Blue (#3b82f6)Backend (.env):

```

  - SWAPPABLE: Green (#10b981)```bash

**Backend will run on**: `http://localhost:5000`

  - SWAP_PENDING: Orange (#f59e0b)cd backend

#### 4. Frontend Setup

- Click event to view/edit detailscp .env.example .env

Open a **new terminal window**:

- Create event by clicking empty slots# Edit .env and update with your NeonDB connection strings

```bash

# Navigate to frontend directory- Responsive mobile layout```

cd frontend

- Navigate between months/weeks

# Install dependencies

npm install### Running with Docker



# Set up environment variables#### 11. **Trust Score System** ✅

cp .env.example .env

- **Algorithm**: Using Docker with NeonDB:

# Edit .env file:

# VITE_API_BASE_URL=http://localhost:5000  - 70% completion rate (accepted swaps / total swaps)

# VITE_SOCKET_URL=http://localhost:5000

  - 20% activity bonus (total swaps completed)```bash

# Start development server

npm run dev  - 10% rejection penalty# Create .env file in root with your NeonDB credentials

```

- **Score Range**: 0-100cp backend/.env .env

**Frontend will run on**: `http://localhost:5173`

- **Visual Badges**: Color-coded by tier

#### 5. Access the Application

  - 90-100: Excellent (Green) ⭐# From the project root

Open your browser and navigate to:

- **Frontend**: http://localhost:5173  - 75-89: Good (Blue) ✓docker-compose up --build

- **Backend API**: http://localhost:5000

- **API Health Check**: http://localhost:5000/health  - 60-74: Fair (Yellow) !```

- **Database GUI**: Run `npx prisma studio` in backend directory (port 5555)

  - 40-59: Poor (Orange) ⚠

#### 6. Test the Application

  - 0-39: Very Poor (Red) ✗This will start:

**Quick Test Workflow**:

- **Leaderboard**: Top users ranked by trust score- Backend API on port 5000 (connected to NeonDB cloud)

1. **Register User 1**: 

   - Email: `user1@example.com`- **Auto-updates**: Recalculates after each swap- Frontend on port 3000

   - Password: `password123`

- **Display**: Profile page, marketplace listings

2. **Login as User 1** and create some events:

   - Mark at least one as SWAPPABLEAccess the application at: **http://localhost:3000**



3. **Register User 2**: #### 12. **Real-time Notifications** ✅

   - Email: `user2@example.com`

   - Password: `password123`- **Technology**: Socket.io with JWT authentication### Running Locally (Recommended for Development)



4. **Login as User 2** and create events:- **Features**:

   - Mark at least one as SWAPPABLE

  - Instant notifications without page refresh#### Initialize Database

5. **As User 2**, go to Marketplace:

   - See User 1's swappable slots  - Browser push notifications (with permission)

   - Request a swap by offering one of your slots

  - Notification center dropdown**Option 1: Using SQL Script (Easiest)**

6. **Login as User 1**, go to Swap Requests:

   - See incoming request from User 2  - Unread count badge1. Open NeonDB SQL Editor in your browser

   - Accept the swap

  - Connection status indicator2. Copy contents of `init-neondb.sql`

7. **Verify**: Both users should see the swapped events in their calendars!

- **Notification Types**:3. Paste and run in SQL Editor

### Alternative: Run with Docker

  - Swap request received

```bash

# Make sure .env file exists in backend directory with NeonDB credentials  - Swap accepted/rejected**Option 2: Using Prisma Migrate**

cp backend/.env.example backend/.env

# Edit backend/.env with your NeonDB connection strings  - Trust score updated```bash



# From project root  - Event changescd backend

docker-compose up --build

- **Auto-reconnection**: Handles network drops gracefullynpx prisma migrate deploy

# Access:

# Frontend: http://localhost:3000- **Rooms**: Targeted broadcasts to specific users```

# Backend: http://localhost:5000

```



---#### 13. **Smart Matching Algorithm** ✅See `NEONDB_SETUP.md` for detailed instructions.



## 📚 API Documentation- **AI-Powered Recommendations**: Scores potential swaps (0-100)



### Base URL- **Scoring Factors**:#### Backend Setup



- **Development**: `http://localhost:5000/api`  - **Time Compatibility** (35%): Similar time slots preferred

- **Production**: `https://your-backend.onrender.com/api`

  - **Trust Score Match** (30%): Reliable partners prioritized```bash

### Authentication

  - **Swap History** (20%): Previous successful swaps togethercd backend

All protected endpoints require JWT token in the Authorization header:

  - **Activity Level** (15%): Active users preferred

```

Authorization: Bearer <your-jwt-token>- **Match Reasons**: Explains why each swap is recommended# Install dependencies

```

- **Visual Display**: npm install

### API Endpoints Reference

  - Circular progress bars

| Method | Endpoint | Description | Auth Required |

|--------|----------|-------------|---------------|  - Color-coded scores (green > 80, yellow 60-80, red < 60)# Make sure .env has your NeonDB connection strings

| **Authentication** | | | |

| POST | `/auth/signup` | Register new user | ❌ |  - Badge indicators (⏰ ⭐ 📈 🔥)# DATABASE_URL and DIRECT_URL

| POST | `/auth/login` | Login and receive JWT token | ❌ |

| **Events** | | | |- **API Endpoints**:

| GET | `/events` | Get all user's events | ✅ |

| POST | `/events` | Create new event | ✅ |  - `GET /api/matches/:eventId` - Matches for specific event# Generate Prisma Client

| PATCH | `/events/:id` | Update event | ✅ |

| DELETE | `/events/:id` | Delete event | ✅ |  - `GET /api/matches` - All recommended matchesnpx prisma generate

| PATCH | `/events/:id/toggle-swappable` | Toggle event swappable status | ✅ |

| **Swaps** | | | |

| GET | `/swappable-slots` | Get all swappable slots from other users | ✅ |

| POST | `/swap-request` | Create a swap request | ✅ |#### 14. **Google Calendar Sync** ✅# Start development server

| GET | `/swap-requests/incoming` | Get incoming swap requests | ✅ |

| GET | `/swap-requests/outgoing` | Get outgoing swap requests | ✅ |- **Two-Way Synchronization**: npm run dev

| POST | `/swap-response/:requestId` | Accept or reject a swap request | ✅ |

| GET | `/swap-history` | Get complete swap history | ✅ |  - Import events from Google Calendar```

| GET | `/pending-count` | Get count of pending requests | ✅ |

| **Profile** | | | |  - Export events to Google Calendar

| GET | `/profile` | Get user profile and statistics | ✅ |

| PUT | `/profile` | Update user profile | ✅ |  - Sync changes bidirectionallyBackend will run on: **http://localhost:5000**

| POST | `/profile/password` | Change password | ✅ |

| **Matching** | | | |- **OAuth 2.0 Authentication**: Secure token-based access

| GET | `/matches/:eventId` | Get smart match recommendations for an event | ✅ |

| GET | `/matches` | Get all recommended matches | ✅ |- **Features**:#### Frontend Setup

| **Swap Chains** | | | |

| GET | `/chains/potential` | Find potential multi-party swap chains | ✅ |  - Auto-refresh tokens (60-day expiry)

| POST | `/chains` | Create a swap chain | ✅ |

| GET | `/chains/active` | Get active swap chains | ✅ |  - Connection status management```bash

| POST | `/chains/:id/accept` | Accept participation in a chain | ✅ |

| POST | `/chains/:id/reject` | Reject a swap chain | ✅ |  - Batch import (last month to +6 months)cd frontend

| **Teams** | | | |

| POST | `/teams` | Create a team | ✅ |  - Individual event export

| GET | `/teams` | Get user's teams | ✅ |

| GET | `/teams/:id` | Get team details | ✅ |  - Delete from Google Calendar# Install dependencies

| POST | `/teams/:id/members` | Add member to team | ✅ |

| DELETE | `/teams/:id/members/:userId` | Remove member from team | ✅ |  - Update sync on event changesnpm install

| PATCH | `/teams/:id/role` | Update member role | ✅ |

| POST | `/teams/:id/events` | Create team event | ✅ |- **UI Integration**:

| GET | `/teams/:id/events` | Get team events | ✅ |

| DELETE | `/teams/:id/events/:eventId` | Delete team event | ✅ |  - Connect/Disconnect buttons in Profile# Start development server

| DELETE | `/teams/:id` | Delete team | ✅ |

| **Google Calendar** | | | |  - Import events buttonnpm run dev

| GET | `/google/auth-url` | Get Google OAuth authorization URL | ✅ |

| GET | `/google/callback` | OAuth callback handler | ❌ |  - Export/Sync buttons on Calendar view```

| POST | `/google/import` | Import events from Google Calendar | ✅ |

| POST | `/google/export/:eventId` | Export event to Google Calendar | ✅ |  - Status indicators (connected/disconnected)

| POST | `/google/sync/:eventId` | Sync event with Google Calendar | ✅ |

| DELETE | `/google/disconnect` | Disconnect Google Calendar | ✅ |Frontend will run on: **http://localhost:3000**

| **Leaderboard** | | | |

| GET | `/leaderboard` | Get top users by trust score | ✅ |#### 15. **Multi-Party Swaps (Swap Chains)** ✅

| **Testing** | | | |

| POST | `/test-email` | Test email service | ✅ |- **Graph Algorithm**: DFS-based cycle detection## 📚 API Documentation

| GET | `/health` | Health check endpoint | ❌ |

- **Features**:

### Sample API Requests

  - Detect potential 3+ person swap chainsBase URL: `http://localhost:5000/api`

#### 1. Register a New User

  - Automatic chain suggestions

```http

POST /api/auth/signup  - Participant acceptance tracking### Authentication Endpoints

Content-Type: application/json

  - Auto-execute when all participants accept

{

  "name": "John Doe",  - 48-hour expiration with automatic cleanup| Method | Endpoint | Description | Auth Required |

  "email": "john@example.com",

  "password": "SecurePass123"- **Chain Flow Visualization**:|--------|----------|-------------|---------------|

}

```  - Shows who gives/receives from whom| POST | `/auth/register` | Register new user | No |



**Response**:  - Progress bars for acceptance status| POST | `/auth/login` | Login user | No |

```json

{  - Visual chain diagram with arrows

  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",

  "user": {- **Bonus**: +2 trust score for multi-party participants**Register Request Body**:

    "id": "uuid-here",

    "name": "John Doe",- **API Endpoints**:```json

    "email": "john@example.com",

    "trustScore": 50.0  - `GET /api/chains/potential` - Find potential chains{

  }

}  - `POST /api/chains` - Create swap chain  "name": "John Doe",

```

  - `GET /api/chains/active` - Get active chains  "email": "john@example.com",

#### 2. Login

  - `POST /api/chains/:id/accept` - Accept participation  "password": "password123"

```http

POST /api/auth/login  - `POST /api/chains/:id/reject` - Reject chain}

Content-Type: application/json

```

{

  "email": "john@example.com",#### 16. **Team/Group Features** ✅

  "password": "SecurePass123"

}- **Team Management**:**Login Request Body**:

```

  - Create teams with name and description```json

**Response**:

```json  - Add/remove members by email{

{

  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",  - Role-based permissions (OWNER, ADMIN, MEMBER)  "email": "john@example.com",

  "user": {

    "id": "uuid-here",  - Delete entire team (owner only)  "password": "password123"

    "name": "John Doe",

    "email": "john@example.com"- **Team Events**:}

  }

}  - Schedule team-wide events```

```

  - Shared calendar view for team

#### 3. Create an Event

  - Team-only swap marketplace (planned)**Response**:

```http

POST /api/events  - Recurring team meetings```json

Authorization: Bearer <your-jwt-token>

Content-Type: application/json- **Permissions System**:{



{  - **Owner**: Full control (delete team, manage all)  "message": "Login successful",

  "title": "Team Meeting",

  "startTime": "2025-11-10T10:00:00Z",  - **Admin**: Manage members and events  "token": "eyJhbGciOiJIUzI1NiIs...",

  "endTime": "2025-11-10T11:00:00Z",

  "description": "Weekly team sync",  - **Member**: View and participate in events  "user": {

  "status": "SWAPPABLE"

}- **API Endpoints**:    "id": "uuid",

```

  - `POST /api/teams` - Create team    "email": "john@example.com",

**Response**:

```json  - `GET /api/teams` - Get user's teams    "name": "John Doe"

{

  "id": "event-uuid",  - `GET /api/teams/:id` - Get team details  }

  "title": "Team Meeting",

  "startTime": "2025-11-10T10:00:00.000Z",  - `POST /api/teams/:id/members` - Add member}

  "endTime": "2025-11-10T11:00:00.000Z",

  "status": "SWAPPABLE",  - `DELETE /api/teams/:id/members/:userId` - Remove member```

  "description": "Weekly team sync",

  "userId": "user-uuid",  - `PATCH /api/teams/:id/role` - Update member role

  "createdAt": "2025-11-06T10:00:00.000Z",

  "updatedAt": "2025-11-06T10:00:00.000Z"  - `POST /api/teams/:id/events` - Create team event### Event Endpoints

}

```  - `GET /api/teams/:id/events` - Get team events



#### 4. Get Swappable Slots  - `DELETE /api/teams/:id/events/:eventId` - Delete team eventAll event endpoints require authentication (Bearer token).



```http  - `DELETE /api/teams/:id` - Delete team

GET /api/swappable-slots

Authorization: Bearer <your-jwt-token>| Method | Endpoint | Description |

```

---|--------|----------|-------------|

**Response**:

```json| GET | `/events` | Get all user's events |

[

  {## 🛠️ Technology Stack| POST | `/events` | Create new event |

    "id": "event-uuid",

    "title": "Dentist Appointment",| PUT | `/events/:id` | Update event |

    "startTime": "2025-11-12T14:00:00.000Z",

    "endTime": "2025-11-12T15:00:00.000Z",### Frontend| DELETE | `/events/:id` | Delete event |

    "status": "SWAPPABLE",

    "user": {- **Framework**: React 18.2 with TypeScript 5.2

      "id": "other-user-uuid",

      "name": "Jane Smith",- **Build Tool**: Vite 5.0.8 (Fast HMR, optimized builds)**Create Event Request**:

      "email": "jane@example.com",

      "trustScore": 85.5- **Styling**: Custom CSS with CSS Modules```json

    }

  }- **State Management**: React Context API{

]

```- **Routing**: React Router v6  "title": "Team Meeting",



#### 5. Create Swap Request- **Calendar**: React Big Calendar  "startTime": "2024-12-10T10:00:00Z",



```http- **Real-time**: Socket.io Client  "endTime": "2024-12-10T11:00:00Z"

POST /api/swap-request

Authorization: Bearer <your-jwt-token>- **HTTP Client**: Fetch API with custom wrapper}

Content-Type: application/json

- **Icons**: React Icons```

{

  "requestedSlotId": "their-event-uuid",- **Date Handling**: date-fns

  "offeredSlotId": "my-event-uuid"

}**Update Event Request** (all fields optional):

```

### Backend```json

**Response**:

```json- **Runtime**: Node.js 18+{

{

  "id": "swap-request-uuid",- **Framework**: Express.js 4.18  "title": "Updated Meeting",

  "status": "PENDING",

  "requesterId": "my-user-uuid",- **Language**: TypeScript 5.2  "status": "SWAPPABLE"

  "receiverId": "their-user-uuid",

  "requestedSlotId": "their-event-uuid",- **Database ORM**: Prisma 6.18}

  "offeredSlotId": "my-event-uuid",

  "createdAt": "2025-11-06T10:00:00.000Z"- **Authentication**: JWT (jsonwebtoken 9.0)```

}

```- **Password Hashing**: bcryptjs 2.4



#### 6. Accept/Reject Swap Request- **Real-time**: Socket.io 4.x### Swap Endpoints



```http- **Email Service**: Resend API

POST /api/swap-response/:requestId

Authorization: Bearer <your-jwt-token>- **External APIs**: Google Calendar API (googleapis)| Method | Endpoint | Description |

Content-Type: application/json

- **Validation**: express-validator 7.0|--------|----------|-------------|

{

  "accept": true- **CORS**: cors 2.8| GET | `/swappable-slots` | Get all swappable slots from other users |

}

```- **Environment**: dotenv 16.3| GET | `/swap-requests` | Get user's incoming and outgoing swap requests |



**Response**:| POST | `/swap-request` | Create a new swap request |

```json

{### Database| POST | `/swap-response/:requestId` | Accept or reject a swap request |

  "message": "Swap request accepted successfully",

  "swapRequest": {- **Provider**: NeonDB (Serverless PostgreSQL)

    "id": "swap-request-uuid",

    "status": "ACCEPTED",- **Version**: PostgreSQL 16**Create Swap Request**:

    "requestedSlot": { /* updated event details */ },

    "offeredSlot": { /* updated event details */ }- **Features**: Connection pooling, auto-scaling```json

  }

}- **Schema Management**: Prisma Migrations{

```

- **Models**: 7 main models with complex relationships  "mySlotId": "my-slot-uuid",

---

  "theirSlotId": "their-slot-uuid"

## 🗄️ Database Schema

### DevOps & Deployment}

### Entity Relationship Diagram

- **Frontend Hosting**: Vercel (Edge Network, Auto-deploy)```

```

┌─────────────────┐- **Backend Hosting**: Render (Auto-deploy, Free tier)

│      User       │

├─────────────────┤- **Database Hosting**: NeonDB (Free tier: 512 MB storage)**Respond to Swap Request**:

│ id (PK)         │

│ email (unique)  │- **Version Control**: Git + GitHub```json

│ password        │

│ name            │- **CI/CD**: Automatic deployment on push to main{

│ trustScore      │

│ totalSwaps      │- **Environment Management**: .env files  "accept": true

│ completedSwaps  │

│ rejectedSwaps   │- **Containerization**: Docker + Docker Compose (optional)}

│ createdAt       │

│ updatedAt       │```

└────────┬────────┘

         │---

         │ 1:N

         │### Authentication

┌────────▼────────┐       ┌─────────────────┐

│      Event      │  2:1  │  SwapRequest    │## 🏗️ Architecture

├─────────────────┤◄──────┤─────────────────┤

│ id (PK)         │       │ id (PK)         │Include JWT token in Authorization header:

│ title           │       │ requesterId(FK) │

│ startTime       │       │ receiverId (FK) │### System Architecture```

│ endTime         │       │ requestedSlotId │

│ status          │       │ offeredSlotId   │Authorization: Bearer <your-jwt-token>

│ description     │       │ status          │

│ userId (FK)     │       │ createdAt       │``````

│ googleCalendarId│       │ updatedAt       │

│ createdAt       │       └─────────────────┘┌─────────────────────────────────────────────────────────────┐

│ updatedAt       │

└─────────────────┘│                         Client Layer                         │## 📁 Project Structure

         │

         │ N:1│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │

         │

┌────────▼──────────────┐      ┌─────────────────┐│  │   Browser    │  │    Mobile    │  │   Tablet     │      │```

│ SwapChainParticipant  │ N:1  │   SwapChain     │

├───────────────────────┤◄─────┤─────────────────┤│  │  (Desktop)   │  │    Safari    │  │   Chrome     │      │ServiceHive/

│ id (PK)               │      │ id (PK)         │

│ chainId (FK)          │      │ status          ││  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘      │├── backend/

│ userId (FK)           │      │ expiresAt       │

│ eventId (FK)          │      │ createdAt       ││         │                  │                  │              ││   ├── prisma/

│ hasAccepted           │      │ executedAt      │

│ acceptedAt            │      └─────────────────┘│         └──────────────────┼──────────────────┘              ││   │   ├── migrations/          # Database migrations

└───────────────────────┘

│                            │                                 ││   │   └── schema.prisma        # Prisma schema

┌─────────────────┐

│      Team       ││                    HTTPS + WebSocket                         ││   ├── src/

├─────────────────┤

│ id (PK)         │└────────────────────────────┼─────────────────────────────────┘│   │   ├── controllers/         # Request handlers

│ name            │

│ description     │                             ││   │   │   ├── auth.controller.ts

│ createdById(FK) │

│ createdAt       │┌────────────────────────────┼─────────────────────────────────┐│   │   │   ├── event.controller.ts

│ updatedAt       │

└────────┬────────┘│                    Frontend (Vercel)                         ││   │   │   └── swap.controller.ts

         │

         │ 1:N│  ┌──────────────────────────────────────────────────────┐   ││   │   ├── middleware/          # Express middleware

         │

┌────────▼────────┐      ┌─────────────────┐│  │         React 18 + TypeScript + Vite                 │   ││   │   │   ├── auth.middleware.ts

│   TeamMember    │      │   TeamEvent     │

├─────────────────┤      ├─────────────────┤│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  │   ││   │   │   └── error.middleware.ts

│ id (PK)         │      │ id (PK)         │

│ teamId (FK)     │      │ teamId (FK)     ││  │  │   Pages     │  │ Components  │  │   Context   │  │   ││   │   ├── routes/              # API routes

│ userId (FK)     │      │ title           │

│ role (enum)     │      │ startTime       ││  │  │  - Auth     │  │  - Modal    │  │  - Auth     │  │   ││   │   │   ├── auth.routes.ts

│ joinedAt        │      │ endTime         │

└─────────────────┘      │ description     ││  │  │  - Dashboard│  │  - Toast    │  │  - Socket   │  │   ││   │   │   ├── event.routes.ts

                         │ createdAt       │

                         └─────────────────┘│  │  │  - Calendar │  │  - Badge    │  │  - Theme    │  │   ││   │   │   └── swap.routes.ts

```

│  │  └─────────────┘  └─────────────┘  └─────────────┘  │   ││   │   ├── lib/                 # Utilities

### Key Design Decisions

│  └──────────────────────────────────────────────────────┘   ││   │   │   └── prisma.ts

1. **UUID Primary Keys**: Better security and distributed system compatibility

2. **Cascading Deletes**: When a user is deleted, all their events and swap requests are automatically removed└────────────────────────────┼─────────────────────────────────┘│   │   └── server.ts            # Express app entry

3. **Indexes**: Added on `userId`, `status`, and timestamp fields for faster queries

4. **Enums for Status**:                              ││   ├── package.json

   - EventStatus: `BUSY`, `SWAPPABLE`, `SWAP_PENDING`

   - SwapRequestStatus: `PENDING`, `ACCEPTED`, `REJECTED`                    REST API + Socket.io│   ├── tsconfig.json

   - TeamRole: `OWNER`, `ADMIN`, `MEMBER`

5. **Trust Score**: Float field (0-100) with default 50.0 for new users                             ││   └── Dockerfile

6. **Timestamps**: All models have `createdAt` and `updatedAt` for audit trails

┌────────────────────────────┼─────────────────────────────────┐├── frontend/

---

│                    Backend (Render)                          ││   ├── src/

## 🤔 Assumptions & Challenges

│  ┌──────────────────────────────────────────────────────┐   ││   │   ├── api/                 # API client

### Assumptions Made

│  │      Node.js + Express + TypeScript                  │   ││   │   │   └── client.ts

1. **Time Zones**: All times stored in UTC; client-side handles local timezone conversion

2. **Single Swap per Slot**: A slot can only be in one pending swap request at a time (enforced by SWAP_PENDING status)│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  │   ││   │   ├── components/          # React components

3. **No Swap Cancellation**: Once sent, requests can only be accepted or rejected (not cancelled by requester)

4. **Slot Ownership Transfer**: On swap acceptance, complete ownership transfers (no shared slots)│  │  │   Routes    │  │ Controllers │  │  Services   │  │   ││   │   │   └── Layout.tsx

5. **No Overlap Validation**: System allows users to create overlapping events (can be added if needed)

6. **Email Optional**: Email notifications are optional; app works without Resend API key│  │  │  - Auth     │  │  - Auth     │  │  - Email    │  │   ││   │   ├── context/             # React Context

7. **Google Calendar Optional**: OAuth integration is optional; core features work independently

8. **Trust Score Formula**: Simple weighted algorithm (can be enhanced with machine learning)│  │  │  - Events   │  │  - Events   │  │  - Socket   │  │   ││   │   │   └── AuthContext.tsx

9. **Swap History Retention**: All swap records kept indefinitely (could add archiving/deletion policy)

│  │  │  - Swaps    │  │  - Swaps    │  │  - Google   │  │   ││   │   ├── pages/               # Page components

### Challenges Faced & Solutions

│  │  │  - Teams    │  │  - Profile  │  │  - Trust    │  │   ││   │   │   ├── Login.tsx

#### 1. **Race Condition in Concurrent Swap Requests**

│  │  └─────────────┘  └─────────────┘  └─────────────┘  │   ││   │   │   ├── Register.tsx

**Challenge**: Multiple users trying to swap the same slot simultaneously could create conflicts.

│  │  ┌─────────────┐  ┌─────────────┐                   │   ││   │   │   ├── Dashboard.tsx

**Solution**: 

- Implemented immediate status locking to `SWAP_PENDING` when request created│  │  │ Middleware  │  │   Prisma    │                   │   ││   │   │   ├── Marketplace.tsx

- Used Prisma transactions with optimistic locking

- Added validation checks at multiple layers│  │  │  - Auth     │  │  - Client   │                   │   ││   │   │   └── SwapRequests.tsx



```typescript│  │  │  - Error    │  │  - Schema   │                   │   ││   │   ├── types/               # TypeScript types

// Validation before creating swap request

if (requestedSlot.status !== 'SWAPPABLE') {│  │  └─────────────┘  └─────────────┘                   │   ││   │   │   └── index.ts

  throw new Error('This slot is no longer available');

}│  └──────────────────────────┼───────────────────────────┘   ││   │   ├── App.tsx              # Root component

```

└─────────────────────────────┼───────────────────────────────┘│   │   ├── main.tsx             # Entry point

#### 2. **Atomic Swap Execution**

                              ││   │   └── index.css            # Global styles

**Challenge**: Ensuring all swap-related updates (ownership transfer, status changes, trust scores, notifications) succeed or fail together.

                        PostgreSQL│   ├── package.json

**Solution**: Wrapped all operations in Prisma `$transaction`:

                              ││   ├── vite.config.ts

```typescript

await prisma.$transaction(async (tx) => {┌─────────────────────────────┼───────────────────────────────┐│   ├── tsconfig.json

  // All database operations here

  // If any fails, entire transaction rolls back│                    Database (NeonDB)                         ││   └── Dockerfile

});

```│  ┌──────────────────────────────────────────────────────┐   │├── docker-compose.yml



#### 3. **Real-time State Synchronization**│  │         PostgreSQL 16 (Serverless)                   │   │└── README.md



**Challenge**: Keeping all connected clients in sync without page refresh.│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌────────┐ │   │```



**Solution**:│  │  │  Users  │  │ Events  │  │  Swaps  │  │ Teams  │ │   │

- Socket.io for real-time push notifications

- JWT authentication for secure WebSocket connections│  │  └────┬────┘  └────┬────┘  └────┬────┘  └───┬────┘ │   │## 🤔 Assumptions & Challenges

- Room-based broadcasting to target specific users

- Auto-reconnection handling for network drops│  │       │            │            │            │      │   │



#### 4. **Trust Score Algorithm Design**│  │       └────────────┴────────────┴────────────┘      │   │### Assumptions Made



**Challenge**: Creating a fair reputation system resistant to gaming.│  │                 Relations & Indexes                 │   │



**Solution**:│  └──────────────────────────────────────────────────────┘   │1. **Time Zones**: All times are stored in UTC; client-side formatting handles local display

- Multi-factor weighted scoring (completion rate, activity, penalties)

- Incremental updates after each swap└──────────────────────────────────────────────────────────────┘2. **Single Device**: No real-time sync between multiple devices (could be added with WebSockets)

- Decay mechanism for inactive users (planned)

- Transparent score calculation visible to users                              │3. **Slot Overlap**: System allows overlapping events (could add validation if needed)



#### 5. **Multi-Party Swap Detection**┌─────────────────────────────┼───────────────────────────────┐4. **One Swap at a Time**: A slot can only be in one pending swap at a time



**Challenge**: Finding circular swap chains in a graph of swap requests.│                    External Services                         │5. **No Cancellation**: Swap requests cannot be cancelled once sent (only rejected)



**Solution**:│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │6. **Simple Matching**: Any swappable slot can be requested; no filtering by duration, type, etc.

- Implemented Depth-First Search (DFS) algorithm

- Built adjacency list from pending requests│  │    Resend    │  │    Google    │  │   Vercel     │      │

- Cycle detection with path tracking

- Time complexity: O(V + E) where V = users, E = swap requests│  │    Email     │  │   Calendar   │  │     CDN      │      │### Challenges Faced



#### 6. **TypeScript Type Safety Across Boundaries**│  └──────────────┘  └──────────────┘  └──────────────┘      │



**Challenge**: Maintaining type safety between frontend, backend, and database.└──────────────────────────────────────────────────────────────┘1. **Transaction Management**: Ensuring atomic operations during swaps required careful Prisma transaction implementation



**Solution**:```2. **State Synchronization**: Keeping frontend state in sync after operations without manual refresh

- Prisma generates TypeScript types from schema

- Shared type definitions in both frontend/backend3. **Slot Locking**: Preventing race conditions when multiple users try to swap the same slot

- Strict TypeScript configuration

- API response interfaces### Data Flow4. **TypeScript Types**: Maintaining type safety across API boundaries with Prisma-generated types



#### 7. **Error Handling & User Feedback**5. **Error Handling**: Providing meaningful error messages for various failure scenarios



**Challenge**: Providing meaningful error messages for various failure scenarios.#### Authentication Flow



**Solution**:```### Future Enhancements

- Centralized error handling middleware

- Custom error classes for different scenariosUser → Frontend → POST /api/auth/signup

- Toast notifications for user-friendly messages

- Detailed logging for debugging                ↓- **Real-time Notifications**: WebSocket integration for instant updates



#### 8. **Development vs Production Environments**              Backend validates → Hash password → Save to DB- **Search & Filters**: Filter marketplace by date, duration, title



**Challenge**: Managing different configurations for local development and production deployment.                ↓- **User Preferences**: Save favorite swap partners, set availability



**Solution**:              Generate JWT token → Return to Frontend- **Calendar Integration**: Import/export to Google Calendar, Outlook

- Environment-specific `.env` files

- CORS configuration based on `NODE_ENV`                ↓- **Recurring Events**: Support for repeating time slots

- Conditional logging levels

- Separate database instances (local PostgreSQL vs NeonDB)              Frontend stores token → Redirect to Dashboard- **Unit Tests**: Comprehensive test coverage for critical paths



---```- **Email Notifications**: Alert users of swap requests via email



## 🚀 Future Enhancements- **Deployment**: Deploy to cloud platform (Vercel + Render/Railway)



### Planned Features#### Swap Request Flow



- [ ] **Automated Testing**: Unit tests (Jest), integration tests, E2E tests (Playwright)```## 🧪 Testing the Application

- [ ] **Advanced Filtering**: Filter marketplace by date range, duration, event type

- [ ] **Recurring Events**: Support for repeating time slotsUser A → Browse Marketplace → Select User B's slot

- [ ] **Calendar Import/Export**: Support for .ics files (iCalendar format)

- [ ] **In-app Chat**: Real-time messaging between swap partners  ↓### Quick Test Workflow

- [ ] **User Ratings**: Peer review system beyond trust scores

- [ ] **Swap Templates**: Save common swap patterns for quick reuseSend Swap Request → POST /api/swap-request

- [ ] **Dark Mode**: Theme toggle for better UX

- [ ] **Mobile App**: React Native version for iOS/Android  ↓1. **Register two users** (e.g., user@example.com and user2@example.com)

- [ ] **Progressive Web App**: Offline support and installability

- [ ] **Analytics Dashboard**: Detailed statistics and insightsBackend:2. **Login as User 1**, create events, mark some as SWAPPABLE

- [ ] **Admin Panel**: User management and moderation tools

- [ ] **Multi-language Support**: i18n internationalization  - Validate both slots are SWAPPABLE3. **Login as User 2**, create events, mark some as SWAPPABLE

- [ ] **Time Zone Intelligence**: Smart timezone detection and conversion

- [ ] **AI Recommendations**: Machine learning for optimal swap suggestions  - Create SwapRequest (PENDING)4. **As User 2**, go to Marketplace, see User 1's swappable slots



---  - Update both slots to SWAP_PENDING5. **Request a swap** offering one of User 2's slots



## 📁 Project Structure  - Send email to User B6. **Login as User 1**, go to Swap Requests



```  - Send Socket.io notification to User B7. **Accept the swap** and see calendars update for both users

ServiceHive/

├── backend/                          # Node.js + Express + TypeScript  ↓

│   ├── src/

│   │   ├── controllers/              # Business logic handlersUser B receives notification → Views request## 📄 License

│   │   │   ├── auth.controller.ts

│   │   │   ├── event.controller.ts  ↓

│   │   │   ├── swap.controller.ts

│   │   │   └── profile.controller.tsAccept/Reject → POST /api/swap-response/:idThis project is created for internship assignment purposes.

│   │   ├── routes/                   # API route definitions

│   │   │   ├── auth.routes.ts  ↓

│   │   │   ├── event.routes.ts

│   │   │   ├── swap.routes.tsBackend (if ACCEPT):## 👤 Author

│   │   │   ├── profile.routes.ts

│   │   │   ├── matching.routes.ts  - Start database transaction

│   │   │   ├── swapChain.routes.ts

│   │   │   ├── team.routes.ts  - Swap event ownership (A ↔ B)Created as part of an internship technical challenge.

│   │   │   ├── google.routes.ts

│   │   │   └── leaderboard.routes.ts  - Set both events to BUSY

│   │   ├── middleware/               # Express middleware

│   │   │   ├── auth.middleware.ts    # JWT verification  - Update trust scores (+5 each)---

│   │   │   └── error.middleware.ts   # Error handling

│   │   ├── services/                 # External services  - Commit transaction

│   │   │   ├── email.service.ts      # Resend email

│   │   │   ├── socket.service.ts     # Socket.io  - Send emails to both users**Note**: This application demonstrates full-stack development skills including complex business logic, database design, authentication, and modern React patterns. The swap transaction logic ensures data integrity and prevents edge cases through proper validation and atomic operations.

│   │   │   ├── googleCalendar.service.ts

│   │   │   ├── trustScore.service.ts  - Send Socket.io notifications

│   │   │   └── swapChain.service.ts  ↓

│   │   ├── lib/Both users see updated calendars in real-time

│   │   │   └── prisma.ts             # Prisma client```

│   │   └── server.ts                 # Application entry point

│   ├── prisma/---

│   │   ├── schema.prisma             # Database schema

│   │   └── migrations/               # Migration files## 🚀 Getting Started

│   ├── .env.example                  # Environment template

│   ├── package.json### Prerequisites

│   ├── tsconfig.json

│   └── Dockerfile- **Node.js**: v18.0.0 or higher

│- **npm**: v9.0.0 or higher

├── frontend/                         # React + TypeScript + Vite- **PostgreSQL**: v14+ (or NeonDB account)

│   ├── src/- **Git**: Latest version

│   │   ├── components/               # Reusable UI components

│   │   │   ├── Modal.tsx### Installation

│   │   │   ├── Toast.tsx

│   │   │   ├── ConfirmDialog.tsx#### 1. Clone the Repository

│   │   │   ├── TrustScoreBadge.tsx

│   │   │   ├── NotificationCenter.tsx```bash

│   │   │   └── Navbar.tsxgit clone https://github.com/YOUR-USERNAME/ServiceHive.git

│   │   ├── pages/                    # Route page componentscd ServiceHive

│   │   │   ├── Auth.tsx```

│   │   │   ├── Dashboard.tsx

│   │   │   ├── Marketplace.tsx#### 2. Backend Setup

│   │   │   ├── SwapRequests.tsx

│   │   │   ├── Calendar.tsx```bash

│   │   │   ├── Profile.tsx# Navigate to backend

│   │   │   ├── SwapHistory.tsxcd backend

│   │   │   ├── SwapChains.tsx

│   │   │   └── Teams.tsx# Install dependencies

│   │   ├── context/                  # React Context providersnpm install

│   │   │   ├── AuthContext.tsx

│   │   │   ├── SocketContext.tsx# Set up environment variables

│   │   │   └── ToastContext.tsxcp .env.example .env

│   │   ├── api/# Edit .env with your actual values:

│   │   │   └── client.ts             # API client wrapper# - DATABASE_URL (NeonDB connection string)

│   │   ├── types/# - DIRECT_URL (NeonDB direct connection)

│   │   │   └── index.ts              # TypeScript interfaces# - JWT_SECRET (random secret key)

│   │   ├── styles/                   # CSS files# - RESEND_API_KEY (from resend.com)

│   │   ├── App.tsx                   # Root component# - GOOGLE_CLIENT_ID & SECRET (from Google Cloud Console)

│   │   └── main.tsx                  # Entry point

│   ├── .env.example# Generate Prisma client

│   ├── package.jsonnpx prisma generate

│   ├── tsconfig.json

│   └── vite.config.ts# Run database migrations

│npx prisma migrate dev

├── docker-compose.yml                # Docker orchestration

├── vercel.json                       # Vercel configuration# Build TypeScript

├── README.md                         # This filenpm run build

└── .gitignore

```# Start development server

npm run dev

---```



## 📄 LicenseBackend will run on `http://localhost:5000`



This project was created as part of an internship technical assignment.#### 3. Frontend Setup



---```bash

# Open new terminal, navigate to frontend

## 🙏 Acknowledgmentscd frontend



Built with:# Install dependencies

- [React](https://reactjs.org/)npm install

- [TypeScript](https://www.typescriptlang.org/)

- [Node.js](https://nodejs.org/)# Set up environment variables

- [Express](https://expressjs.com/)cp .env.example .env

- [Prisma](https://www.prisma.io/)# Edit .env with your backend URL:

- [NeonDB](https://neon.tech/)# VITE_API_BASE_URL=http://localhost:5000

- [Socket.io](https://socket.io/)# VITE_SOCKET_URL=http://localhost:5000

- [Resend](https://resend.com/)

# Start development server

---npm run dev

```

**Built with ❤️ for demonstrating full-stack development skills**

Frontend will run on `http://localhost:5173`

**Happy Swapping! 🔄**

#### 4. Access the Application

Open your browser and navigate to:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/health
- **Prisma Studio**: Run `npx prisma studio` (opens on port 5555)

---

## 🌐 Deployment

### Quick Deployment Guide

#### Step 1: Push to GitHub

```bash
# Initialize Git (if not already)
git init
git add .
git commit -m "Initial commit: SlotSwapper application"

# Create repo at github.com/new, then:
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git branch -M main
git push -u origin main
```

#### Step 2: Deploy Backend to Render

1. Go to https://render.com and sign up/login
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Configure:
   - **Name**: `slotswapper-backend`
   - **Region**: Singapore (or closest to your DB)
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install && npx prisma generate && npm run build`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free`

5. Add Environment Variables:
   ```
   DATABASE_URL = your-neondb-pooled-connection-string
   DIRECT_URL = your-neondb-direct-connection-string
   JWT_SECRET = your-random-secret-key
   PORT = 10000
   NODE_ENV = production
   FRONTEND_URL = https://your-app.vercel.app
   RESEND_API_KEY = your-resend-api-key
   FROM_EMAIL = onboarding@resend.dev
   GOOGLE_CLIENT_ID = your-google-client-id
   GOOGLE_CLIENT_SECRET = your-google-client-secret
   GOOGLE_REDIRECT_URI = https://your-backend.onrender.com/api/google/callback
   ```

6. Click **"Create Web Service"** and wait 5-10 minutes

#### Step 3: Deploy Frontend to Vercel

1. Go to https://vercel.com and sign up/login
2. Click **"Add New"** → **"Project"**
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

5. Add Environment Variables:
   ```
   VITE_API_BASE_URL = https://slotswapper-backend.onrender.com
   VITE_SOCKET_URL = https://slotswapper-backend.onrender.com
   ```

6. Click **"Deploy"** and wait 2-3 minutes

#### Step 4: Update CORS

Update `FRONTEND_URL` in Render environment variables to your Vercel URL. Both services will auto-redeploy on GitHub push.

---

## 📚 API Documentation

### Base URL
- **Development**: `http://localhost:5000/api`
- **Production**: `https://your-backend.onrender.com/api`

### Authentication

All protected endpoints require JWT token in Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

### Key Endpoints

#### Authentication
- `POST /auth/signup` - Register new user
- `POST /auth/login` - Login and get JWT token

#### Events
- `GET /events` - Get user's events
- `POST /events` - Create new event
- `PATCH /events/:id` - Update event
- `DELETE /events/:id` - Delete event
- `PATCH /events/:id/toggle-swappable` - Toggle swap status

#### Swaps
- `GET /swappable-slots` - Browse available slots
- `POST /swap-request` - Create swap request
- `GET /swap-requests/incoming` - Get incoming requests
- `GET /swap-requests/outgoing` - Get outgoing requests
- `POST /swap-response/:id` - Accept/reject request
- `GET /swap-history` - Get swap history

#### Profile
- `GET /profile` - Get user profile
- `PUT /profile` - Update profile
- `POST /profile/password` - Change password

#### Matching
- `GET /matches/:eventId` - Get matches for event
- `GET /matches` - Get all matches

#### Teams
- `POST /teams` - Create team
- `GET /teams` - Get user's teams
- `POST /teams/:id/members` - Add member
- `DELETE /teams/:id/members/:userId` - Remove member

For complete API documentation, see [API_REFERENCE.md](./API_REFERENCE.md)

---

## 🗄️ Database Schema

### Models

- **User**: Authentication, profile, trust score
- **Event**: Calendar events with status
- **SwapRequest**: Swap negotiation records
- **SwapChain**: Multi-party swap chains
- **SwapChainParticipant**: Chain participants
- **Team**: Team management
- **TeamMember**: Team membership
- **TeamEvent**: Team-wide events

### Key Relationships

```
User (1) ──────< (N) Event
Event (1) ──────< (2) SwapRequest
User (1) ──────< (N) SwapRequest (requester/receiver)
SwapChain (1) ──────< (N) SwapChainParticipant
Team (1) ──────< (N) TeamMember
Team (1) ──────< (N) TeamEvent
```

---

## 📁 Project Structure

```
ServiceHive/
├── backend/                    # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── controllers/        # Business logic
│   │   ├── routes/             # API endpoints
│   │   ├── middleware/         # Auth, validation
│   │   ├── services/           # External services
│   │   └── server.ts           # App entry point
│   ├── prisma/
│   │   └── schema.prisma       # Database schema
│   └── package.json
│
├── frontend/                   # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   ├── pages/              # Route pages
│   │   ├── context/            # React Context
│   │   ├── api/                # API client
│   │   └── types/              # TypeScript types
│   └── package.json
│
├── README.md                   # This file
├── docker-compose.yml          # Docker configuration
└── vercel.json                 # Vercel deployment config
```

---

## 🎓 Learning Outcomes

### Technical Skills Demonstrated

- ✅ **Full-Stack Development**: End-to-end application architecture
- ✅ **TypeScript**: Type-safe codebase on frontend and backend
- ✅ **React Ecosystem**: Context API, Router, Hooks
- ✅ **Node.js/Express**: RESTful API design and implementation
- ✅ **Database Design**: Prisma ORM, migrations, complex relationships
- ✅ **Authentication**: JWT token-based authentication
- ✅ **Real-time**: Socket.io WebSocket communication
- ✅ **OAuth 2.0**: Google Calendar API integration
- ✅ **Email Service**: Resend API integration
- ✅ **Algorithms**: Graph algorithms (DFS), weighted scoring
- ✅ **DevOps**: Docker, Vercel, Render, NeonDB deployment
- ✅ **Security**: Password hashing, input validation, CORS
- ✅ **UI/UX**: Responsive design, accessibility, animations

---

## 🚀 Future Enhancements

### Planned Features
- [ ] Drag & drop calendar events
- [ ] Dark mode toggle
- [ ] User avatar upload
- [ ] In-app chat between users
- [ ] Advanced analytics dashboard
- [ ] React Native mobile app
- [ ] Progressive Web App (PWA)
- [ ] Automated testing (Jest, Playwright)
- [ ] Admin panel
- [ ] Multi-language support

---

## 📄 License

This project is licensed under the **MIT License**.

```
MIT License

Copyright (c) 2025 SlotSwapper

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🙏 Acknowledgments

### Technologies
- [React](https://reactjs.org/) - UI framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Node.js](https://nodejs.org/) - Runtime
- [Express](https://expressjs.com/) - Web framework
- [Prisma](https://www.prisma.io/) - Database ORM
- [NeonDB](https://neon.tech/) - Serverless PostgreSQL
- [Socket.io](https://socket.io/) - Real-time communication
- [Resend](https://resend.com/) - Email service
- [Vercel](https://vercel.com/) - Frontend hosting
- [Render](https://render.com/) - Backend hosting

---

## 📊 Project Statistics

- **Total Files**: ~85 files
- **Lines of Code**: ~12,000+ lines
- **Frontend Components**: 20+ React components
- **Backend Routes**: 50+ API endpoints
- **Database Models**: 7 main models
- **Features Implemented**: 16 major features
- **Technologies Used**: 15+ technologies
- **Status**: ✅ **Production Ready**

---

## 🎯 Assignment Completion Summary

### ✅ All Core Requirements Met
1. ✅ **User Authentication** - JWT-based with signup/login
2. ✅ **Backend Calendar & Data Model** - 7 models, comprehensive schema
3. ✅ **Swap Logic** - Complete request/response flow with transactions
4. ✅ **Frontend UI/UX** - Professional, responsive, user-friendly

### ✅ Bonus Features (Exceeded Expectations)
- ✅ Real-time notifications (Socket.io)
- ✅ Email notifications (Resend)
- ✅ Trust score & leaderboard system
- ✅ Smart matching algorithm
- ✅ Multi-party swaps (graph algorithms)
- ✅ Team/group features
- ✅ Google Calendar sync (OAuth 2.0)
- ✅ Export functionality (CSV, JSON, ICS)
- ✅ Calendar view (React Big Calendar)
- ✅ Swap history & analytics
- ✅ Deployment (Vercel + Render + NeonDB)
- ✅ Containerization (Docker support)

---

**Built with ❤️ using React, TypeScript, Node.js, Express, Prisma, and PostgreSQL**

---

## ⭐ Star This Repository

If you found this project helpful or interesting, please consider giving it a star! ⭐

**Happy Swapping! 🔄**
