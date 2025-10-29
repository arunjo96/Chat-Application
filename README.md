# Chat Application - Secure Real-Time Messaging Platform

## Overview
This is a full-stack real-time chat application built with Node.js, Express, MongoDB, and Socket.IO for the backend, with React, Redux, and Tailwind CSS for the frontend. It features not only real-time messaging but also a complete authentication system with secure user management.

## Features
- **Real-time Communication**: Bidirectional messaging using Socket.IO
- **User Authentication**:
  - Secure login and registration
  - Password reset functionality
  - JWT-based authentication
- **Message Persistence**: All messages are stored in MongoDB
- **Message History**: Automatically loads conversation history
- **Responsive UI**: Mobile-friendly design with Tailwind CSS
- **State Management**: Redux Toolkit for predictable state
- **Auto-reconnect**: Handles network interruptions gracefully
- **Offline Message Queue**: Stores messages when offline


## Technology Stack

### Backend
- **Node.js** & **Express.js**: Server framework
- **MongoDB** with **Mongoose**: Database
- **Socket.IO**: Real-time communication
- **JWT**: Authentication tokens
- **Bcrypt**: Password hashing
- **Nodemailer**: Email for password reset

### Frontend
- **React**: UI library
- **Redux Toolkit**: State management
- **Socket.IO Client**: Real-time client
- **Tailwind CSS**: Styling
- **Axios**: HTTP requests
- **React Router**: Navigation
- **React Icons**: UI icons

## Project Structure

### Backend Structure
```
backend/
├── src/
│   ├── config/
│   │   ├── Db.js          
│   │   └── socket.js      
│   ├── controller/
│   │   ├── messageController.js  
│   │   └── authController.js    
│   ├── middleware/
│   │   ├── errorHandler.js      
│   │   └── authMiddleware.js     
│   ├── models/
│   │   ├── message.js           
│   │   └── user.js            
│   ├── routes/
│   │   ├── messageRoutes.js     
│   │   └── authRoutes.js        
│   └── utils/
│       ├── generateToken.js       
│       └── sendMail.js            
└── server.js                     
```

### Frontend Structure
```
frontend/
├── src/
│   ├── components/
│   │   ├── ChatInterface.jsx    
│   │   ├── MessageInput.jsx    
│   │   ├── MessageList.jsx   
│   │   ├── Login.jsx            
│   │   ├── Register.jsx         
│   │   ├── ForgotPassword.jsx   
│   │   └── ResetPassword.jsx    
│   ├── features/
│   │   ├── messageSlice.js     
│   │   ├── socketSlice.js      
│   │   └── authSlice.js         
│   ├── hooks/
│   │   └── socketService.js     
│   ├── utils/
│   │   └── axiosConfig.js     
│   ├── store/
│   │   └── index.js             
│   ├── App.jsx                
│   └── main.jsx                 
```
## API Endpoints

### Authentication Endpoints
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/register` | POST | Create a new user account |
| `/api/auth/login` | POST | User login |
| `/api/auth/forgot-password` | POST | Request password reset |
| `/api/auth/reset-password/:token` | POST | Reset password with token |

### Message Endpoints
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/messages` | GET | Retrieve message history |
| `/api/messages` | POST | Save a new message |

## Installation

 Clone the repository
   ```
   git clone https://github.com/arunjo96/Chat-Application.git
   ```