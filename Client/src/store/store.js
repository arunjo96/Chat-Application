
import { configureStore } from '@reduxjs/toolkit';
import messagesReducer from '../features/messageSlice';
import socketReducer from '../features/socketSlice';

export const store = configureStore({
  reducer: {
    messages: messagesReducer,
    socket: socketReducer,
  },
});
