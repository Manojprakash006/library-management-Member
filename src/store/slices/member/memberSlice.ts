import { createSlice } from "@reduxjs/toolkit";
import { fetchFooterStats } from "../../../features/member/thunks/memberThunk";

interface MemberState {
  footerStats: {
    booksRead: number;
    totalRequests: number;
    memberSince: string;
    loading: boolean;
  };
}

const initialState: MemberState = {
  footerStats: {
    booksRead: 0,
    totalRequests: 0,
    memberSince: "",
    loading: false,
  },
};

const memberSlice = createSlice({
  name: "member",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    
    builder
      .addCase(fetchFooterStats.pending, (state) => {
        state.footerStats.loading = true;
      })
      .addCase(fetchFooterStats.fulfilled, (state, action) => {
        state.footerStats.loading = false;
        state.footerStats.booksRead = action.payload.booksRead;
        state.footerStats.totalRequests = action.payload.totalRequests;
        state.footerStats.memberSince = action.payload.memberSince;
      })
      .addCase(fetchFooterStats.rejected, (state) => {
        state.footerStats.loading = false;
      });
  },
});

export default memberSlice.reducer;