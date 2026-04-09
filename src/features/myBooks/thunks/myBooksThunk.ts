import { createAsyncThunk } from "@reduxjs/toolkit";
import { getMyBooksAPI } from "../services/myBooks";

export const fetchBooksData = createAsyncThunk(
  "myBooks/fetchBorrowedBooks", async (_, thunkAPI) => {
    console.log("Thunk called for myBooks");
    try {
      const response = await getMyBooksAPI();
      console.log("full api response for myBooks :", response);
      return response;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || "Error");
    }
  }
);