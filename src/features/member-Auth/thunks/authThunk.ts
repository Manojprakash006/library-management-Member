import { createAsyncThunk } from "@reduxjs/toolkit";
import { API_END_POINTS } from "../../../api/httpEndPoints";
import httpClient from "../../../api/httpClient";

interface RegisterPayload {
  name: string,
  email: string,
  phone: string,
  address: string,
  password: string
}

export const registerMemberThunk = createAsyncThunk<any, RegisterPayload, { rejectValue: string }>(
  "auth/registerMember", async(payload: RegisterPayload, {rejectWithValue}) => {
    try {
      const response = await httpClient.post(API_END_POINTS.auth.register, payload);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data?.message || "Registration Failed"); 
    }
  }
);

export const logoutMemberThunk = createAsyncThunk<any, void, { rejectValue: string }>(
  "auth/logoutMember", async(_, {rejectWithValue}) => {
    try {
      const response = await httpClient.post(API_END_POINTS.auth.logout);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data?.message || "Logout Failed");
    }
  }
);