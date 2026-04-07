import { createAsyncThunk } from "@reduxjs/toolkit";
import { getFooterStatsAPI } from "../services/memberService";

export const fetchFooterStats = createAsyncThunk(
  "member/fetchFooterStats",
  async (_, thunkAPI) => {
    try {
      const response = await getFooterStatsAPI();
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);