import { createSlice } from "@reduxjs/toolkit";
import { fetchOverdueBooksData } from "../../../features/dashboard/thunks/overDueBooksThunk";

type OverdueBook = {
  status: ReactNode;
  _id: string;
  bookId: {
    title: string;
    author?: string;
    rackNumber: string;
  };
  bookRequestId: string;
  dueDate: string;
  overDue: number;
  issueId: string;
};

interface OverdueState {
  loading: boolean;
  data: OverdueBook[];
  error: string | null;
}

const initialState: OverdueState = {
  loading: false,
  data: [],
  error: null,
};

const overdueSlice = createSlice({
  name: "overdue",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOverdueBooksData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOverdueBooksData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchOverdueBooksData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default overdueSlice.reducer;