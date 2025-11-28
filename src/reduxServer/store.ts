import { configureStore } from "@reduxjs/toolkit";
import userReducer from './slices/userSlice'
import { loginAuth } from "./services/auth/auth";
import themeReducer from "../reduxServer/slices/themSlices";
import languageReducer from '../reduxServer/slices/languageSlice'

export const store = configureStore({

  reducer: {
    user: userReducer,
    theme: themeReducer,
    language: languageReducer,
    [loginAuth.reducerPath]: loginAuth.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loginAuth.middleware),
});

// Types for TS
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;