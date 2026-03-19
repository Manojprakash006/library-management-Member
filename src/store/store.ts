import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import dashboardReducer from "./slices/dashboardSlice";
import browseBooksSlice from "./slices/browseBooksSlice";

export const Store = configureStore({
  reducer: {
    auth: authReducer,
    dashboard: dashboardReducer,
    browseBooks: browseBooksSlice,
  },
});

export type RootState = ReturnType<typeof Store.getState>;
export type AppDispatch = typeof Store.dispatch;