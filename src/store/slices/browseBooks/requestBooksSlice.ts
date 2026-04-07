import { createSlice } from "@reduxjs/toolkit"
import { fetchBookRequestThunk } from "../../../features/browseBooks/thunks/bookRequestThunk"

interface bookRequestState {
  requestId: string,
  bookId: string,
  memberId: string
  loading: boolean,
  error: string | null
}

const initialState: bookRequestState = {
  requestId: "",
  bookId: "",
  memberId: "",
  loading: false,
  error: null
}

export const bookRequestSlice = createSlice({
  name: 'bookRequest',
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    
    builder
    .addCase(fetchBookRequestThunk.pending, (state) => {
      state.loading = true;
      state.error = null;
    })

    .addCase(fetchBookRequestThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.requestId = action.payload.requestId;
      state.bookId = action.payload.bookId;
      state.memberId = action.payload.memberId;
    })

    .addCase(fetchBookRequestThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string || "Book Request Failed"
    })
  }
});

export default bookRequestSlice.reducer;