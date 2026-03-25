import { createAsyncThunk } from "@reduxjs/toolkit";
import { getRecentRequestAPI } from "../services/recentRequest";

export const fetchRecentRequestData = createAsyncThunk(
  "dashboard/fetchOverdueBooks", async (_, thunkAPI) => {
    try {
      const response = await getRecentRequestAPI();
      return response.data.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error");
    }
  }
);