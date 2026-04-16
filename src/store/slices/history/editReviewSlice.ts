import { createSlice } from "@reduxjs/toolkit";
import { updateReviewThunk } from "../../../features/history/thunks/editReviewThunk";

interface ReviewState {
  loading: boolean;
  error: string | null;
  success: boolean;
}

const initialState: ReviewState = {
  loading: false,
  error: null,
  success: false,
};

const editReviewSlice = createSlice({
  name: "editReview",
  initialState,
  reducers: {
    resetReviewState: (state) => {
      state.success = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(updateReviewThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateReviewThunk.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(updateReviewThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { resetReviewState } = editReviewSlice.actions;
export default editReviewSlice.reducer;