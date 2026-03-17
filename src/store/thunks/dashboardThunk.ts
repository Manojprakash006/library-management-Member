import { createAsyncThunk } from "@reduxjs/toolkit";
import { getDashboardApi, getOverdueBooksAPI } from "../../services/dashboard";

export const fetchDashboardData = createAsyncThunk(
  "dashboard/fetchDashboardData", async (_, thunkAPI) => {
    try {
      const data = await getDashboardApi();
      return data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

export const fetchOverdueBooksData = createAsyncThunk(
  "dashboard/fetchOverdueBooks", async (_, thunkAPI) => {
    try {
      const data = await getOverdueBooksAPI();
      return data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);