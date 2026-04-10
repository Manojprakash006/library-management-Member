import { createAsyncThunk } from "@reduxjs/toolkit";
import { getBookReviewsAPI } from "../services/bookReview";

export const fetchBookReviewsData = createAsyncThunk(
  "member/fetchBookReviews", async (bookId: string, {rejectWithValue}) => {
    try {
      const response = await getBookReviewsAPI(bookId);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Error fetching reviews");
    }
  }
);