import { createSlice } from "@reduxjs/toolkit";
import { fetchMemberProgressSummary, getAchievementsThunk, getDamageHistoryThunk, getFinePaymentsThunk, getOverdueBooksThunk, getReadingActivityThunk } from "../../../features/myProgress/thunks/myProgressThunk";

interface MemberProgressState {
  summary: any;
  damageHistory: any[];
  damageHistoryLoading: boolean;
  readingActivity: any[];
  finePayments: any;
  overdueBooks: any[];
  achievements: any;
  loading: boolean;
  error: any;
}

const initialState: MemberProgressState = {
  summary: null,
  damageHistory: [],
  damageHistoryLoading: false,
  readingActivity: [],
  finePayments: null,
  overdueBooks: [],
  achievements: null,
  loading: false,
  error: null,
};

const memberProgressSlice = createSlice({
  name: "myProgress",

  initialState,

  reducers: {},

  extraReducers: (builder) => {

    builder

      .addCase(fetchMemberProgressSummary.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchMemberProgressSummary.fulfilled, (state, action) => {
        state.loading = false;
        state.summary = action.payload;
      })

      .addCase(fetchMemberProgressSummary.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(getDamageHistoryThunk.pending, (state) => {
        state.damageHistoryLoading = true;
      })

      .addCase(getDamageHistoryThunk.fulfilled, (state, action) => {
        state.damageHistoryLoading = false;
        state.damageHistory = action.payload.data;
      })

      .addCase(getDamageHistoryThunk.rejected, (state) => {
        state.damageHistoryLoading = false;
      })

      .addCase(getReadingActivityThunk.fulfilled, (state, action) => {
        state.readingActivity = action.payload.data;
      })

      .addCase(getFinePaymentsThunk.fulfilled, (state, action) => {
        state.finePayments = action.payload;
      })

      .addCase(getOverdueBooksThunk.fulfilled, (state, action) => {
        state.overdueBooks = action.payload.data;
      })

      .addCase(getAchievementsThunk.fulfilled, (state, action) => {
        state.achievements = action.payload.data;
      })
  },
});

export default memberProgressSlice.reducer;