import { createAsyncThunk } from "@reduxjs/toolkit";
import { getBrowseBooksApi} from "../services/browseBooks"; 
import type { Book } from "../../../DataTypes/type";

export const fetchBrowseBooksData = createAsyncThunk<any, { page?: number; limit?: number } | void>(
  "browseBooks/fetchBrowseBooksData", async (params, thunkAPI) => {
    try {
      const page = params?.page || 1;
      const limit = params?.limit || 9;
      const response = await getBrowseBooksApi(page, limit);
      return response; // Correctly return the full body (data, total, etc.)
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);
