import { createAsyncThunk } from "@reduxjs/toolkit";
import { postRenewBooksAPI } from "../services/renewBooks";

export const fetchRenewBooksData = createAsyncThunk(
  "myBooks/fetchRenewBooksData",
  async (data: { 
    issueId: string;
    renewDays?: number;
    reason?: string; }, thunkAPI) => {
    try {
      const response = await postRenewBooksAPI(data);
      return response;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);