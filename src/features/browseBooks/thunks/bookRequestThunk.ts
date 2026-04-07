import { createAsyncThunk } from "@reduxjs/toolkit";
import { postBookRequestApi } from "../services/requestBooks";

interface BookRequestPayload {
  bookId: string,
  memberId: string,
  requestType: string
}

interface BookRequestResponse {
  requestId: string;
  bookId: string;
  memberId: string;
}

export const fetchBookRequestThunk = createAsyncThunk<BookRequestResponse, BookRequestPayload, { rejectValue: string}>(
  "browseBooks/createBookRequestData", async (payload: BookRequestPayload, { rejectWithValue }) => {
    try {
      const response = await postBookRequestApi(payload);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data?.message || "Bookrequest Failed");
    }
  }
);