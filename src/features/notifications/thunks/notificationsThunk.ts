import { createAsyncThunk } from "@reduxjs/toolkit";
import { 
  getNotificationsApi, 
  getUnreadNotificationsApi, 
  markAsReadApi, 
  markAllAsReadApi 
} from "../services/notifications";

export const fetchNotifications = createAsyncThunk(
  "notifications/fetchNotifications", async (_, thunkAPI) => {
    try {
      const response = await getNotificationsApi();
      return response.data || [];
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to fetch notifications');
    }
  }
);

export const fetchUnreadNotifications = createAsyncThunk(
  "notifications/fetchUnreadNotifications", async (_, thunkAPI) => {
    try {
      const response = await getUnreadNotificationsApi();
      return response.data || [];
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to fetch unread notifications');
    }
  }
);

export const markNotificationAsRead = createAsyncThunk(
  "notifications/markAsRead", async (id: string, thunkAPI) => {
    try {
      await markAsReadApi(id);
      return id;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to mark as read');
    }
  }
);

export const markAllNotificationsAsRead = createAsyncThunk(
  "notifications/markAllAsRead", async (_, thunkAPI) => {
    try {
      await markAllAsReadApi();
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || 'Failed to mark all as read');
    }
  }
);
