import { createAsyncThunk } from "@reduxjs/toolkit";
import { toggleReviewLikeApi } from "../services/likesCountService";

export const toggleReviewLikeData = createAsyncThunk(
  "reviews/toggleLike",
  async (reviewId: string, { rejectWithValue }) => {
    try {
      const response = await toggleReviewLikeApi(reviewId);
      return response; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Error toggling like");
    }
  }
);