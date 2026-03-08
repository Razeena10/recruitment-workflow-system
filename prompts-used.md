# AI Prompts Used for Development

This project was developed using an AI-First development approach where most of the code was generated using AI and then refined manually.

## Prompt 1 – Backend Setup

Generate a Node.js Express backend for a recruitment workflow management system.

Requirements:
- MongoDB database
- JWT authentication
- Role based access control
- Roles: account_manager and client
- REST APIs for clients, projects, vendors, trainees and interviews.

---

## Prompt 2 – MongoDB Models

Generate MongoDB schemas for the following entities:

- User
- Client
- Project
- Vendor
- Training
- Trainee
- Interview

Include relationships between projects, trainings and vendors.

---

## Prompt 3 – Authentication System

Generate a JWT authentication system using Node.js, Express and MongoDB.

Include:
- Login API
- Password hashing using bcrypt
- JWT token generation
- Middleware to protect routes.

---

## Prompt 4 – RBAC Middleware

Create role based access control middleware for Express.

Roles:
- Account Manager
- Client

Account Manager can:
- Create clients
- Create projects
- Assign vendors
- Manage trainees

Client can:
- View projects
- Conduct interviews
- Hire trainees.

---

## Prompt 5 – React Frontend

Generate a React frontend using:

- React Router
- Axios
- Tailwind CSS

Pages required:
- Login Page
- Account Manager Dashboard
- Client Dashboard
- Project Management
- Vendor Management
- Trainee Management.

---

## Prompt 6 – Workflow Builder

Create a drag-and-drop workflow builder using React Flow.

Nodes required:

- Start
- Project Type
- Training Required
- Training Type
- Vendor Assignment
- Certification
- Interview
- Hire

Allow users to connect nodes and create custom workflows.

---

## Prompt 7 – Business Logic Validation

Add validation rules:

If project type is "onsite", minimum two trainings must be selected.
Offsite projects can have any number of trainings.