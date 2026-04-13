import { createSlice } from "@reduxjs/toolkit";
import { cancelRequestThunk } from "../../../features/bookRequest/thunks/cancelRequestThunk";

interface CancelRequestState {
  loading: boolean;
  success: boolean;
  error: string | null;
}

const initialState: CancelRequestState = {
  loading: false,
  success: false,
  error: null,
};

const cancelRequestSlice = createSlice({
  name: "cancelRequest",
  initialState,
  reducers: {
    resetCancelState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(cancelRequestThunk.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(cancelRequestThunk.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
        state.error = null;
      })
      .addCase(cancelRequestThunk.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload as string;
      });
  },
});

export const { resetCancelState } = cancelRequestSlice.actions;
export default cancelRequestSlice.reducer;
