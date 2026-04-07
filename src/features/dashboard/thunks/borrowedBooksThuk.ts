import { createAsyncThunk } from "@reduxjs/toolkit";
import { getBorrowedBookstAPI } from "../services/borrowedBooks";

export const fetchborrowedBooksData = createAsyncThunk(
  "dashboard/fetchBorrowedBooks", async (_, thunkAPI) => {
    try {
      const response = await getBorrowedBookstAPI();
      return response.data.map((item: any) => ({ ...item }));
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error fetching Borrow Books");
    }
  }
);