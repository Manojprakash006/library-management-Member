import { createSlice } from "@reduxjs/toolkit"
import { fetchBrowseBooksData } from "../../../features/browseBooks/thunks/browseBooksThunk";
import type { Book } from "../../../DataTypes/type";

interface browseBookState {
  books: Book[];
  loading: boolean;
  error: string | null;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const initialState: browseBookState = {
  books: [],
  loading: false,
  error: null as string | null,
  total: 0,
  page: 1,
  limit: 9,
  totalPages: 0,
}

const browswBooksSlice = createSlice({
  name: "browseBooks",
  initialState,
  reducers: {
    setPagination: (state, action) => {
      state.page = action.payload.page;
      state.limit = action.payload.limit;
    }
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchBrowseBooksData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchBrowseBooksData.fulfilled, (state, action) => {
        state.loading = false;
        if (Array.isArray(action.payload)) {
          // Handle old array format
          state.books = action.payload;
          state.total = action.payload.length;
          state.totalPages = 1;
        } else if (action.payload && typeof action.payload === 'object') {
          // Handle new paginated object format
          state.books = action.payload.data || [];
          state.total = action.payload.total || 0;
          state.page = action.payload.page || 1;
          state.limit = action.payload.limit || 9;
          state.totalPages = action.payload.totalPages || 0;
        }
      })

      .addCase(fetchBrowseBooksData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      });
  }
});

export const { setPagination } = browswBooksSlice.actions;
export default browswBooksSlice.reducer;