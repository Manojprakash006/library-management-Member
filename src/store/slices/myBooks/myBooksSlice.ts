import { createSlice } from "@reduxjs/toolkit";
import { fetchBooksData } from "../../../features/myBooks/thunks/myBooksThunk";

interface MyBooksState {
  data: any[];
  loading: boolean;
  error: any;
}

const initialState: MyBooksState = {
  data: [],
  loading: false,
  error: null,
};

const myBooksSlice = createSlice({
  name: "myBooks",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooksData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBooksData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchBooksData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default myBooksSlice.reducer;