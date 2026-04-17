import { createAsyncThunk } from "@reduxjs/toolkit";
import { getMyBooksAPI } from "../services/myBooks";

export const fetchBooksData = createAsyncThunk(
  "myBooks/fetchBorrowedBooks", async (_, thunkAPI) => {
    try {
      const response = await getMyBooksAPI();
      console.log("log from myBooks thunk :", response);
      return response;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error");
    }
  }
);