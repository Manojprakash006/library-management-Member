import { createAsyncThunk } from "@reduxjs/toolkit";
import { getOverdueBooksAPI } from "../services/overDueBooks";

export const fetchOverdueBooksData = createAsyncThunk(
  "dashboard/fetchOverdueBooks", async (_, thunkAPI) => {
    try {
      const response = await getOverdueBooksAPI();
      
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error");
    }
  }
);