import { createAsyncThunk } from "@reduxjs/toolkit";
import { postRenewBooksAPI } from "../services/renewBooks";

export const fetchRenewBooksData= createAsyncThunk(
  "myBooks/fetchRenewBooksData",
  async (_, thunkAPI) => {
    try {
      const response = await postRenewBooksAPI(data: any);
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);