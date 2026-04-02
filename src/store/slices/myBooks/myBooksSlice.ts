import { createSlice } from "@reduxjs/toolkit";
import { fetchRenewBooksData } from "../../../features/myBooks/thunks/renewBooksThunk";

interface RenewState {
  loading: boolean;
  success: boolean;
  error: string | null;
}

const initialState: RenewState = {
  loading: false,
  success: false,
  error: null,
};

const renewBooksSlice = createSlice({
  name: "renewBooks",
  initialState,
  reducers: {
    resetRenewState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRenewBooksData.pending, (state) => {
        state.loading = true;
        state.success = false;
      })
      .addCase(fetchRenewBooksData.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(fetchRenewBooksData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { resetRenewState } = renewBooksSlice.actions;
export default renewBooksSlice.reducer;