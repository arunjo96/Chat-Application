
  import { configureStore } from '@reduxjs/toolkit';
  import messagesReducer from '../features/messageSlice';
import socketReducer from '../features/socketSlice';
import authReducer from '../features/authSlice';

  export const store = configureStore({
    reducer: {
      messages: messagesReducer,
      socket: socketReducer,
      auth : authReducer
    },
  });
