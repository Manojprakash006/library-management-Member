import { createAsyncThunk } from "@reduxjs/toolkit";
import { updateReviewAPI } from "../services/editReviewService";

export const updateReviewThunk = createAsyncThunk(
  "review/updateReview",
  async (
    {
      reviewId,
      data,
    }: {
      reviewId: string;
      data: {
        rating: number;
        reviewTitle: string;
        review: string;
      };
    },
    { rejectWithValue }
  ) => {
    try {
      const res = await updateReviewAPI(reviewId, data);
      return res;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Update failed");
    }
  }
);