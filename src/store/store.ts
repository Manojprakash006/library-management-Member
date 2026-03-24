import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import dashboardReducer from "./slices/dashboard/dashboardSlice";
import browseBooksReducer from "./slices/browseBooks/browseBooksSlice";
import bookRequestReducer from "./slices/browseBooks/requestBooksSlice";

export const Store = configureStore({
  reducer: {
    auth: authReducer,
    dashboard: dashboardReducer,
    browseBooks: browseBooksReducer,
    bookRequest: bookRequestReducer,
  },
});

export type RootState = ReturnType<typeof Store.getState>;
export type AppDispatch = typeof Store.dispatch;