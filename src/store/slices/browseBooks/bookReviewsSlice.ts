import { createSlice } from "@reduxjs/toolkit";
import { fetchBookReviewsData } from "../../../features/browseBooks/thunks/bookReviewsThunk";
  import { toggleReviewLikeData } from "../../../features/browseBooks/thunks/likeCountThunk";

interface ReviewState {
  bookReviews: any[];
  reviewsLoading: boolean;
  reviewsError: any;
}

const initialState: ReviewState = {
  bookReviews: [],
  reviewsLoading: false,
  reviewsError: null,
};

const reviewSlice = createSlice({
  name: "getReview",
  initialState,
  reducers: {},

  extraReducers: (builder) => {

    builder
      .addCase(fetchBookReviewsData.pending, (state) => {
        state.reviewsLoading = true;
        state.reviewsError = null;
      })

      .addCase(fetchBookReviewsData.fulfilled, (state, action) => {
        state.reviewsLoading = false;
        state.bookReviews = action.payload;
      })

      .addCase(fetchBookReviewsData.rejected, (state, action) => {
        state.reviewsLoading = false;
        state.reviewsError = action.payload;
      });

    builder.addCase(toggleReviewLikeData.fulfilled, (state, action) => {
      const updatedReview = action.payload;

      state.bookReviews = state.bookReviews.map((review: any) =>
        review._id === updatedReview._id ? updatedReview : review
      );
    });

  },
});

export default reviewSlice.reducer;