import { createSlice } from "@reduxjs/toolkit";
import { registerMemberThunk, logoutMemberThunk } from "../../features/member-Auth/thunks/authThunk";

interface AuthState {
  user: any;
  member: any | null,
  loading: boolean,
  success: boolean,
  error: string | null,
  logoutLoading: boolean,
  logoutSuccess: boolean,
  logoutError: string | null
}

const initialState: AuthState = {
  member: null,
  loading: false,
  success: false,
  error: null,
  user: undefined,
  logoutLoading: false,
  logoutSuccess: false,
  logoutError: null
}

export const authSlice = createSlice({
  name: 'memberAuth',
  initialState,
  reducers: {
    resetLogoutState: (state) => {
      state.logoutLoading = false;
      state.logoutSuccess = false;
      state.logoutError = null;
    },
    clearAuthState: (state) => {
      state.member = null;
      state.user = undefined;
      state.success = false;
      state.error = null;
    }
  },

  extraReducers: (builder) => {

    builder
      .addCase(registerMemberThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(registerMemberThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.member = action.payload;
      })

      .addCase(registerMemberThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string|| "Registration failed"
      })

      .addCase(logoutMemberThunk.pending, (state) => {
        state.logoutLoading = true;
        state.logoutError = null;
      })

      .addCase(logoutMemberThunk.fulfilled, (state) => {
        state.logoutLoading = false;
        state.logoutSuccess = true;
        state.member = null;
        state.user = undefined;
      })

      .addCase(logoutMemberThunk.rejected, (state, action) => {
        state.logoutLoading = false;
        state.logoutError = action.payload as string || "Logout failed";
      })
  }
});

export const { resetLogoutState, clearAuthState } = authSlice.actions;
export default authSlice.reducer;