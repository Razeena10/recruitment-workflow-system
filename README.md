# Recruitment & Training Workflow Management System

A full-stack web application for managing recruitment and training workflows with role-based access control.

## Demo Video

A walkthrough of the application demonstrating the workflow builder and project lifecycle

Video Link:
https://screenrec.com/share/eJIyOjp86Z

## Tech Stack

### Frontend
- React 19
- Tailwind CSS
- React Router
- Axios
- React Flow (Workflow Builder)

### Backend
- Node.js
- Express.js
- MongoDB
- JWT Authentication
- Mongoose

## Features

### Roles & Permissions

#### Account Manager
- Create and manage clients
- Create and manage projects
- Assign vendors to trainings
- Manage trainees
- Build project workflows
- View all data

#### Client
- View assigned projects
- Interview trainees
- Shortlist candidates
- Send offer letters
- Hire candidates

### Business Rules
- Onsite projects must have at least 2 trainings
- Offsite projects can have any number of trainings
- Training types: Computer Skills, Business Skills, Logic Skills
- Payment responsibility: ABC Corp, Client, or Trainee
- Workflow: Project → Training → Certification → Interview → Hiring

## Project Structure

```
├── backend/
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── middleware/      # Auth middleware
│   ├── server.js        # Express server
│   └── .env             # Environment variables
├── frontend/
│   ├── src/
│   │   ├── api/         # Axios configuration
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── App.jsx      # Main app component
│   │   └── main.jsx     # Entry point
│   └── tailwind.config.js
└── README.md
```

## Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```
MONGODB_URI=mongodb://localhost:27017/workflowDB
JWT_SECRET=your_jwt_secret_key_change_in_production
PORT=5000
```

**For MongoDB Atlas:** Replace MONGODB_URI with your Atlas connection string

4. Seed the database:
```bash
npm run seed
```

5. Start the server:
```bash
npm start
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## Login Credentials

After seeding, use these accounts:

**Manager Account:**
- Email: `manager@abc.com`
- Password: `password123`

**Client Accounts:**
- Email: `client@techcorp.com` / Password: `password123`
- Email: `client@bizsolve.com` / Password: `password123`

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Clients
- `POST /api/clients` - Create client (Manager only)
- `GET /api/clients` - Get all clients
- `GET /api/clients/:id` - Get single client
- `PUT /api/clients/:id` - Update client (Manager only)
- `DELETE /api/clients/:id` - Delete client (Manager only)

### Projects
- `POST /api/projects` - Create project (Manager only)
- `GET /api/projects` - Get all projects (filtered by role)
- `GET /api/projects/:id` - Get single project
- `PUT /api/projects/:id` - Update project (Manager only)
- `DELETE /api/projects/:id` - Delete project (Manager only)

### Vendors
- `POST /api/vendors` - Create vendor (Manager only)
- `GET /api/vendors` - Get all vendors
- `GET /api/vendors/:id` - Get single vendor
- `PUT /api/vendors/:id` - Update vendor (Manager only)
- `DELETE /api/vendors/:id` - Delete vendor (Manager only)

### Trainings
- `POST /api/trainings` - Create training (Manager only)
- `GET /api/trainings` - Get all trainings
- `GET /api/trainings/:id` - Get single training
- `PUT /api/trainings/:id` - Update training (Manager only)
- `DELETE /api/trainings/:id` - Delete training (Manager only)

### Trainees
- `POST /api/trainees` - Create trainee (Manager only)
- `GET /api/trainees` - Get all trainees
- `GET /api/trainees/:id` - Get single trainee
- `PUT /api/trainees/:id` - Update trainee (Manager only)
- `DELETE /api/trainees/:id` - Delete trainee (Manager only)

### Interviews
- `POST /api/interviews` - Create interview
- `GET /api/interviews` - Get all interviews
- `GET /api/interviews/:id` - Get single interview
- `PUT /api/interviews/:id` - Update interview status
- `DELETE /api/interviews/:id` - Delete interview

## Creating Test Users

Use the register endpoint to create test users:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Manager",
    "email": "manager@abc.com",
    "password": "password123",
    "role": "manager"
  }'
```

## Troubleshooting

### MongoDB Connection Error

If you see: `Operation users.findOne() buffering timed out`

**Solution:** MongoDB is not running or not installed.

**Option 1: Use MongoDB Atlas (Recommended)**
1. Sign up at https://www.mongodb.com/cloud/atlas
2. Create free cluster (M0)
3. Get connection string
4. Update `backend/.env` with your connection string

**Option 2: Install MongoDB Locally**
1. Download from https://www.mongodb.com/try/download/community
2. Install and start MongoDB service
3. Verify with `mongosh` command

### Port Already in Use

```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5000 | xargs kill -9
```

## License

MIT
