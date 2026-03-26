import { createAsyncThunk } from "@reduxjs/toolkit";
import { getRecentRequestAPI } from "../services/recentRequest";

export const fetchRecentRequestData = createAsyncThunk(
  "dashboard/fetchRecentRequests", async (_, thunkAPI) => {
    try {
      const response = await getRecentRequestAPI();
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error");
    }
  }
);