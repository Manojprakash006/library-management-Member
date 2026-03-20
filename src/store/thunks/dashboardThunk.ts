import { createAsyncThunk } from "@reduxjs/toolkit";
import { getDashboardApi, getOverdueBooksAPI } from "../../services/dashboard";

export const fetchDashboardData = createAsyncThunk(
  "dashboard/fetchDashboardData", async (_, thunkAPI) => {
    try {
      const response = await getDashboardApi();
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

export const fetchOverdueBooksData = createAsyncThunk(
  "dashboard/fetchOverdueBooks", async (_, thunkAPI) => {
    try {
      const response = await getOverdueBooksAPI();
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);