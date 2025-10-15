import { io } from 'socket.io-client';
import { setMessages, addMessage, fetchMessages } from '../features/messageSlice';
import { socketConnected, socketDisconnected, socketError } from '../features/socketSlice';

let socket = null;
let reconnectAttempts = 0;
const MAX_RECONNECT_ATTEMPTS = 5;

export const initializeSocket = (dispatch) => {
  if (socket) {
    socket.disconnect();
  }
  
  const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';
  
  const options = {
    reconnectionAttempts: MAX_RECONNECT_ATTEMPTS,
    reconnectionDelay: 1000,
    timeout: 5000,
    transports: ['websocket', 'polling']
  };
  
  socket = io(SOCKET_URL, options);
  
  socket.on('connect', () => {
    dispatch(socketConnected(socket.id));
    reconnectAttempts = 0;
    dispatch(fetchMessages());
  });
  
  socket.on('message_history', (messages) => {
    dispatch(setMessages(messages));
  });
  
  socket.on('receive_message', (message) => {
    dispatch(addMessage(message));
  });
  
  socket.on('error', (error) => {
    dispatch(socketError(error.message || 'An error occurred with the socket connection'));
  });
  
  socket.on('disconnect', () => {
    dispatch(socketDisconnected());
  });
  
  socket.on('connect_error', (error) => {
    reconnectAttempts++;
    
    if (reconnectAttempts >= MAX_RECONNECT_ATTEMPTS) {
      socket.disconnect();
      dispatch(socketError(`Failed to connect after ${MAX_RECONNECT_ATTEMPTS} attempts. Please check your connection.`));
    } else {
      dispatch(socketError(`Trying to reconnect (${reconnectAttempts}/${MAX_RECONNECT_ATTEMPTS})...`));
    }
  });
  
  return socket;
};

export const sendMessage = (messageData) => {
  if (socket && socket.connected) {
    socket.emit('send_message', messageData);
    return true;
  } else {
    return false;
  }
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

export const requestMessageHistory = () => {
  if (socket && socket.connected) {
    socket.emit('get_message_history');
    return true;
  }
  return false;
};
