// client/src/redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import prescriptionReducer from './prescriptionSlice';
import authReducer from './authSlice'; // Import the new auth reducer

export const store = configureStore({
  reducer: {
    auth: authReducer, // Add auth reducer
    prescriptions: prescriptionReducer,
  },
});