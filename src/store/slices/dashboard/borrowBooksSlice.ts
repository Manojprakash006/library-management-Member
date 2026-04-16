import { createSlice } from "@reduxjs/toolkit";
import { fetchborrowedBooksData } from "../../../features/dashboard/thunks/borrowedBooksThuk";

type BorrowedBook = {
  _id: string;
  bookId: {
    title: string;
    author?: string;
    rackNumber?: string;
    isbn?: string;
  };
  issueDate?: string;
  issueId?: string,
  dueDate: string;
  status: string;
  issueType: string;
  fine?: number;
  finePerDay?: number;
  daysOverdue?: number;
};

interface BorrowedBooksState {
  borrowedBooks: BorrowedBook[];
  loading: boolean;
  error: string | null;
}

const initialState: BorrowedBooksState = {
  borrowedBooks: [],
  loading: false,
  error: null,
};

const borrowedBooksSlice = createSlice({
  name: "borrowedBooks",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder

      .addCase(fetchborrowedBooksData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchborrowedBooksData.fulfilled, (state, action) => {
        state.loading = false;
        state.borrowedBooks = action.payload || [];
      })

      .addCase(fetchborrowedBooksData.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to fetch borrowed books";
      });
  },
});

export default borrowedBooksSlice.reducer;