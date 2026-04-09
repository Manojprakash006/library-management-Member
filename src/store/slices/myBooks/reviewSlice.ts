import { createSlice } from "@reduxjs/toolkit";
import { createReviewThunk } from "../../../features/myBooks/thunks/createReviewThunk";

const reviewSlice = createSlice({
    name: 'reviews',
    initialState: {
        loading: false,
        error: null,
    },
    reducers: {},

    extraReducers: (builder) => {
        builder
        .addCase(createReviewThunk.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(createReviewThunk.fulfilled, (state) => {
            state.loading = false;
        })
        .addCase(createReviewThunk.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        });
    },
});

export default reviewSlice.reducer;