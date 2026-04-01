import { createSlice } from "@reduxjs/toolkit"
import { fetchBrowseBooksData } from "../../../features/browseBooks/thunks/browseBooksThunk";
import type { Book } from "../../../DataTypes/type";

interface browseBookState {
  books: Book[];
  loading: boolean;
  error: string | null;
}

const initialState: browseBookState = {
    books: [],
    loading: false,
    error: null as string | null
}

const browswBooksSlice = createSlice({
  name: "browseBooks",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
    .addCase(fetchBrowseBooksData.pending, (state) => {
      state.loading = true;
      state.error = null;
    })

    .addCase(fetchBrowseBooksData.fulfilled, (state, action) => {
      console.log("browseBooks-payload:", action.payload);
      state.loading = false;
      state.books = action.payload;
    })

    .addCase(fetchBrowseBooksData.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || "Something went wrong";
    });
  }
});

export default browswBooksSlice.reducer;