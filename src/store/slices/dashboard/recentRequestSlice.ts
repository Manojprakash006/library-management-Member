import { createSlice } from "@reduxjs/toolkit";
import { fetchRecentRequestData } from "../../../features/dashboard/thunks/recentRequestThunk";

type RecentRequest = {
  _id: string;
  bookId: {
    title: string;
    author: string;
  };
  requestId: string;
  createdAt: string;
  status: string;
  priority: string;
  requestType: string;
  requestDate: string;
};

interface RecentRequestState {
  loading: boolean;
  data: RecentRequest[];
  error: string | null;
}

const initialState: RecentRequestState = {
  loading: false,
  data: [],
  error: null,
};

const recentRequestSlice = createSlice({
  name: "recentRequests",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchRecentRequestData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRecentRequestData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchRecentRequestData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default recentRequestSlice.reducer;