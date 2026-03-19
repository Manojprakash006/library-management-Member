import { createAsyncThunk } from "@reduxjs/toolkit";
import { getBrowseBooksApi } from "../../services/browseBooks";
import type { Book } from "../../DataTypes/type";

export const fetchBrowseBooksData = createAsyncThunk<Book[]>(
  "browseBooks/fetchBrowseBooksData", async (_, thunkAPI) => {
    try {
      const data = await getBrowseBooksApi();
      return data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);