import { createSlice } from "@reduxjs/toolkit";
import { fetchFooterStats } from "../../../features/member/thunks/memberThunk";

interface MemberState {
  footerStats: {
    name: string,
    email: string,
    phone: string,
    memberId: string,
    address: string,
    booksRead: number;
    totalRequests: number;
    memberSince: string;
    loading: boolean;
    memId: string;
  };
}

const initialState: MemberState = {
  footerStats: {
    name: "",
    email: "",
    memberId: "",
    address: "",
    phone: "",
    booksRead: 0,
    totalRequests: 0,
    memberSince: "",
    memId: "",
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
        state.footerStats.name = action.payload.name;
        state.footerStats.email = action.payload.email;
        state.footerStats.phone = action.payload.phone;
        state.footerStats.address = action.payload.address;
        state.footerStats.memberId = action.payload.memberId;
        state.footerStats.booksRead = action.payload.booksRead;
        state.footerStats.totalRequests = action.payload.totalRequests;
        state.footerStats.memberSince = action.payload.memberSince;
        state.footerStats.memId = action.payload.memId;
      })
      .addCase(fetchFooterStats.rejected, (state) => {
        state.footerStats.loading = false;
      });
  },
});

export default memberSlice.reducer;