import { createAsyncThunk } from "@reduxjs/toolkit";
import { getBrowseBooksApi} from "../services/browseBooks"; 
import type { Book } from "../../../DataTypes/type";

export const fetchBrowseBooksData = createAsyncThunk<any, { page?: number; limit?: number; search?: string } | void>(
  "browseBooks/fetchBrowseBooksData", async (params, thunkAPI) => {
    try {
      const page = params?.page || 1;
      const limit = params?.limit || 9;
      const search = params?.search || "";
      const response = await getBrowseBooksApi(page, limit, search);
      return response; // Correctly return the full body (data, total, etc.)
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);
