import { Server } from "socket.io";
import { saveMessage, getMessages } from '../controller/messageController.js';

const configureSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL,
      methods: ["GET", "POST"],
      allowedHeaders: ["Content-Type"]
    }
  });

  const connectedClients = new Set();

  io.on('connection', (socket) => {
    connectedClients.add(socket.id);
    
    getMessages()
      .then((messages) => {
        socket.emit('message_history', messages);
      })
      .catch(() => {
        socket.emit('error', { message: 'Failed to fetch message history' });
      });
    
    socket.on('get_message_history', () => {
      getMessages()
        .then((messages) => {
          socket.emit('message_history', messages);
        })
        .catch(() => {
          socket.emit('error', { message: 'Failed to fetch message history' });
        });
    });
    
    socket.on('send_message', async (messageData) => {
      try {
        const savedMessage = await saveMessage(messageData);
        if (savedMessage) {
          io.emit('receive_message', savedMessage);
        }
      } catch (error) {
        socket.emit('error', { message: 'Failed to process message' });
      }
    });
    
    socket.on('join_room', (roomId) => {
      socket.join(roomId);
    });
    
    socket.on('disconnect', () => {
      connectedClients.delete(socket.id);
    });
  });

  return io;
};

export default configureSocket;
