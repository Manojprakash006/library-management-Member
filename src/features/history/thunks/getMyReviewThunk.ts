import { createAsyncThunk } from "@reduxjs/toolkit";
import { getMyReviewsAPI } from "../services/getMyReviewsService";

export const getMyReviewsThunk = createAsyncThunk(
  "review/getMyReviews",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getMyReviewsAPI();
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Failed");
    }
  }
);