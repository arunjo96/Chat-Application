import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const MESSAGES_STORAGE_KEY = 'chat_messages';

const saveMessagesToStorage = (messages) => {
  try {
    localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify(messages));
  } catch (error) {}
};

const getMessagesFromStorage = () => {
  try {
    const storedMessages = localStorage.getItem(MESSAGES_STORAGE_KEY);
    return storedMessages ? JSON.parse(storedMessages) : [];
  } catch (error) {
    return [];
  }
};

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const API_URL = `${BASE_URL}`;

export const fetchMessages = createAsyncThunk(
  'messages/fetchMessages',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(API_URL);
      if (response.data && response.data.data && Array.isArray(response.data.data)) {
        return response.data.data;
      } else if (Array.isArray(response.data)) {
        return response.data;
      } else {
        throw new Error('Unexpected API response format');
      }
    } catch (error) {
      return rejectWithValue(error.response?.data || { 
        message: `Failed to fetch messages: ${error.message}` 
      });
    }
  }
);

export const sendMessageAPI = createAsyncThunk(
  'messages/sendMessage',
  async (messageData, { rejectWithValue }) => {
    try {
      const response = await axios.post(API_URL, messageData);
      if (response.data && response.data.data) {
        return response.data.data;
      } else {
        return response.data;
      }
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Failed to send message' });
    }
  }
);

const messagesSlice = createSlice({
  name: 'messages',
  initialState: {
    items: getMessagesFromStorage(),
    status: 'idle',
    error: null,
    lastMessageId: null
  },
  reducers: {
    setMessages: (state, action) => {
      if (Array.isArray(action.payload)) {
        state.items = action.payload;
        state.status = 'succeeded';
        saveMessagesToStorage(action.payload);
      } else {
        state.items = [];
        state.error = 'Invalid message data received';
      }
    },
    addMessage: (state, action) => {
      if (!Array.isArray(state.items)) state.items = [];

      const exists = state.items.some(msg => 
        msg && msg._id === action.payload._id || 
        (msg && msg.text === action.payload.text && 
         msg.user === action.payload.user &&
         msg.time === action.payload.time)
      );
      
      if (!exists) {
        state.items.push(action.payload);
        state.lastMessageId = action.payload._id;
        saveMessagesToStorage(state.items);
      }
    },
    clearMessages: (state) => {
      state.items = [];
      state.status = 'idle';
      state.error = null;
      localStorage.removeItem(MESSAGES_STORAGE_KEY);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMessages.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        if (Array.isArray(action.payload)) {
          state.status = 'succeeded';
          state.items = action.payload;
          state.error = null;
          saveMessagesToStorage(action.payload);
        } else {
          state.status = 'failed';
          state.error = 'Invalid data format received from API';
        }
      })
      .addCase(fetchMessages.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload?.message || 'Failed to fetch messages';
      })
      .addCase(sendMessageAPI.fulfilled, (state, action) => {
        if (!Array.isArray(state.items)) state.items = [];

        const exists = state.items.some(msg => msg && msg._id === action.payload._id);
        
        if (!exists) {
          state.items.push(action.payload);
          state.lastMessageId = action.payload._id;
          saveMessagesToStorage(state.items);
        }
      })
      .addCase(sendMessageAPI.rejected, (state, action) => {
        state.error = action.payload?.message || 'Failed to send message';
      });
  }
});

export const { setMessages, addMessage, clearMessages } = messagesSlice.actions;

export const selectAllMessages = (state) => Array.isArray(state.messages.items) ? state.messages.items : [];
export const selectMessageStatus = (state) => state.messages.status;
export const selectMessageError = (state) => state.messages.error;
export const selectLastMessageId = (state) => state.messages.lastMessageId;

export default messagesSlice.reducer;
