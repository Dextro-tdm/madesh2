import { configureStore } from '@reduxjs/toolkit';
import userReducer from './CreateSlice';

const store = configureStore({
  reducer: {
    user: userReducer,
  },
});

export default store;