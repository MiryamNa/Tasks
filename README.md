# Task Management System

## Overview

A full-stack Task Management System designed to streamline task assignment, user management, team collaboration, and real-time communication.

The application includes authentication and authorization, role-based access control, task management, an interactive dashboard, real-time notifications, and user-to-user messaging.

---

## Technologies

### Frontend
- Angular
- TypeScript
- RxJS
- Angular Material
- Angular Signals
- Reactive Forms
- Custom Directives
- Custom Pipes

### Backend
- Node.js
- Express.js
- REST API

### Database
- SQL Server
- Stored Procedures
- Triggers

### Real-Time Communication
- WebSocket

---

## Features

### User Management
- User registration and authentication
- Role-based authorization
- User administration and management

### Task Management
- Create, update, and delete tasks
- Task assignment
- Status tracking and workflow management

### Dashboard
- Centralized task overview
- User-specific statistics
- Activity monitoring

### Real-Time Chat & Notifications
- Instant messaging between users
- Live task update notifications
- WebSocket-based communication

---

## Architecture

The application follows a layered architecture with a clear separation of concerns:

- Angular services for business logic and API communication
- State management using RxJS and Angular Signals
- RESTful API built with Node.js and Express
- SQL Server database utilizing Stored Procedures and Triggers
- Route guards and permission-based access control
- Real-time communication using WebSockets

---

## Project Structure

```text
TasksProject
├── Tasks-client
└── Tasks-server
```

---

## Installation

### Client

```bash
cd Tasks-client
npm install
ng serve
```

### Server

```bash
cd Tasks-server
npm install
node index.js
```

---

## Key Skills Demonstrated

- Full Stack Development
- Angular Application Architecture
- REST API Design
- Real-Time Applications with WebSockets
- SQL Server Database Design
- Authentication & Authorization
- State Management
- Clean Architecture Principles

---

## Author

Miryam Na