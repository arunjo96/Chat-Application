import { createSlice } from '@reduxjs/toolkit';

const socketSlice = createSlice({
  name: 'socket',
  initialState: {
    isConnected: false,
    id: null,
    error: null,
    isReconnecting: false,
    reconnectAttempts: 0
  },
  reducers: {
    socketConnected: (state, action) => {
      state.isConnected = true;
      state.id = action.payload;
      state.error = null;
      state.isReconnecting = false;
      state.reconnectAttempts = 0;
    },
    socketDisconnected: (state) => {
      state.isConnected = false;
      state.id = null;
    },
    socketError: (state, action) => {
      state.error = action.payload;
      state.isConnected = false;
    },
    socketReconnecting: (state, action) => {
      state.isReconnecting = true;
      state.reconnectAttempts = action.payload;
    },
    clearSocketError: (state) => {
      state.error = null;
      state.reconnectAttempts = 0;
      state.isReconnecting = false;
    }
  }
});

export const {
  socketConnected,
  socketDisconnected,
  socketError,
  socketReconnecting,
  clearSocketError
} = socketSlice.actions;

export const selectSocketConnected = (state) => state.socket.isConnected;
export const selectSocketId = (state) => state.socket.id;
export const selectSocketError = (state) => state.socket.error;
export const selectIsReconnecting = (state) => state.socket.isReconnecting;
export const selectReconnectAttempts = (state) => state.socket.reconnectAttempts;

export default socketSlice.reducer;
