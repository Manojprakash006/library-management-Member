import { createAsyncThunk } from "@reduxjs/toolkit";
import { getRecentRequestAPI } from "../services/recentRequest";

export const fetchborrowedBooksData = createAsyncThunk(
  "dashboard/fetchBorrowedBooks", async (_, thunkAPI) => {
    try {
      const response = await getRecentRequestAPI();
      return response.data.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error");
    }
  }
);