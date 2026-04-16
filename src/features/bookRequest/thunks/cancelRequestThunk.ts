import { createAsyncThunk } from "@reduxjs/toolkit";
import { cancelRequestAPI } from "../services/cancelRequest";

export const cancelRequestThunk = createAsyncThunk(
  "bookRequest/cancel",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await cancelRequestAPI(id);
      return response;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to cancel request"
      );
    }
  }
);
