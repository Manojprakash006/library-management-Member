import { createAsyncThunk } from "@reduxjs/toolkit";
import { postwriteReviewAPI } from "../services/writeReview";

export const createReviewThunk = createAsyncThunk(
    'reviews/create', async (data: any, {rejectWithValue}) => {
        try {
            return await postwriteReviewAPI(data);
        } catch (error: any) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
)