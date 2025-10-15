# Real-Time Chat Application Documentation

## Overview
This documentation covers a full-stack real-time chat application built with Node.js, Express, MongoDB, Socket.IO for the backend, and React, Redux for the frontend. The application enables real-time messaging with persistent storage.


## Features
- Real-time bidirectional communication
- Message persistence in MongoDB
- Message history retrieval
- Auto-reconnect functionality
- Responsive UI with Tailwind CSS
- State management with Redux
- Offline message queue capability

## Technology Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- Socket.IO
- Dotenv

### Frontend
- React
- Redux Toolkit
- Socket.IO Client
- Tailwind CSS
- Axios
- React Icons




## Project Structure

### Backend Structure
```
backend/
├── src/
│   ├── config/
│   │   ├── Db.js          
│   │   └── socket.js       
│   ├── controller/
│   │   └── messageController.js  
│   ├── middleware/
│   │   └── errorHandler.js      
│   ├── models/
│   │   └── message.js            
│   └── routes/
│       └── messageRoutes.js      
└── server.js                     
```

### Frontend Structure
```
frontend/
├── src/
│   ├── components/
│   │   ├── ChatInterface.jsx    
│   │   ├── MessageInput.jsx    
│   │   └── MessageList.jsx    
│   ├── features/
│   │   ├── messageSlice.js     
│   │   └── socketSlice.js       
│   ├── hooks/
│   │   └── socketService.js     
│   ├── store/
│   │   └── index.js             
│   ├── App.jsx                
│   └── main.jsx                 
```

## Backend Architecture

### Database Connection
MongoDB connection is established via Mongoose in `config/Db.js`. It uses environment variables for secure connection details.

### Socket.IO Integration
The Socket.IO server is configured in `config/socket.js`, handling real-time events:
- `connection`: Client connection establishment
- `send_message`: Receiving new messages
- `get_message_history`: Serving message history
- `disconnect`: Managing client disconnection

### Message Model
The message schema defined in `models/message.js`:
- `user`: Indicates whether message is from 'user' or 'assistant'
- `text`: Message content
- `time`: Timestamp with default to current time
- `createdAt/updatedAt`: Automatic timestamps

### API Controllers
Message controllers provide functions for:
- `getMessages`: Retrieving message history
- `saveMessage`: Persisting new messages
- `getMessagesAPI/saveMessageAPI`: HTTP endpoint handlers

## Frontend Architecture

### State Management
Redux Toolkit manages application state:
- `messageSlice`: Handles message data, loading states, and errors
- `socketSlice`: Manages socket connection state and reconnection attempts

### Socket Service
The `socketService.js` initializes Socket.IO client connection and provides:
- `initializeSocket`: Setup socket connection and event handlers
- `sendMessage`: Emits message to server
- `disconnectSocket`: Cleanup function
- `requestMessageHistory`: Requests message history from server

### Components
- `ChatInterface`: Main container for the chat UI
- `MessageInput`: Input field and send button for messages
- `MessageList`: Displays message history with formatting

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/messages` | GET | Retrieve message history |
| `/api/messages` | POST | Save a new message |

## Socket Events

| Event | Direction | Description |
|-------|-----------|-------------|
| `connection` | Client → Server | Establishes socket connection |
| `message_history` | Server → Client | Sends message history to client |
| `send_message` | Client → Server | Sends a new message |
| `receive_message` | Server → Client | Broadcasts new message to clients |
| `join_room` | Client → Server | Joins a specific chat room |
| `disconnect` | Client → Server | Handles client disconnection |
| `get_message_history` | Client → Server | Requests message history |


## Installation

https://github.com/arunjo96/Chat-Application.git


---

