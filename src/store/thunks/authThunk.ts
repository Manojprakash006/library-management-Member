import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_END_POINTS } from "../../api/httpEndPoints";

interface RegisterPayload {
  fullName: string,
  email: string,
  phone: string,
  address: string,
  password: string
}

export const registerMemberThunk = createAsyncThunk<any, RegisterPayload, { rejectValue: string }>(
  "auth/registerMember", async(payload: RegisterPayload, {rejectWithValue}) => {
    try {
      const response = await axios.post(API_END_POINTS.auth.register, payload);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data?.message || "Registration Failed"); 
    }
  }
);