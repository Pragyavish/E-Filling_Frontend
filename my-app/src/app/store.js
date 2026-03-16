import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counter/counterslice";
import authReducer from "../features/auth/authSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    auth: authReducer,
  },
}); 
