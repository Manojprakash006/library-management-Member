import { createSlice } from "@reduxjs/toolkit";
import { getMyReviewsThunk } from "../../../features/history/thunks/getMyReviewThunk";

interface ReviewState {
  loading: boolean;
  error: string | null;
  myReviews: any[];
}

const initialState: ReviewState = {
  loading: false,
  error: null,
  myReviews: [],
};

const getMyReviewSlice = createSlice({
  name: "getMyReview",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    
    builder
      .addCase(getMyReviewsThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(getMyReviewsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.myReviews = action.payload;
      })
      .addCase(getMyReviewsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default getMyReviewSlice.reducer;