import { createAsyncThunk } from "@reduxjs/toolkit";
import { getMyBooksAPI } from "../services/myBooks";

export const fetchBooksData = createAsyncThunk(
  "dashboard/fetchBorrowedBooks", async (_, thunkAPI) => {
    try {
      const response = await getMyBooksAPI();
      return response.data.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error");
    }
  }
);