import { createSlice } from '@reduxjs/toolkit';
import type { Fine } from '../../features/payments/services';
import { fetchMemberFines, payMemberFine } from '../../features/payments/thunks/paymentThunks';

interface PaymentsState {
  fines: Fine[];
  isLoading: boolean;
  error: string | null;
  successMessage: string | null;
}

const initialState: PaymentsState = {
  fines: [],
  isLoading: false,
  error: null,
  successMessage: null,
};

const paymentsSlice = createSlice({
  name: 'payments',
  initialState,
  reducers: {
    clearPaymentsError: (state) => {
      state.error = null;
    },
    clearSuccessMessage: (state) => {
      state.successMessage = null;
    },
    clearFines: (state) => {
      state.fines = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMemberFines.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMemberFines.fulfilled, (state, action) => {
        state.isLoading = false;
        state.fines = Array.isArray(action.payload) ? action.payload : (action.payload.data || []);
      })
      .addCase(fetchMemberFines.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(payMemberFine.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(payMemberFine.fulfilled, (state) => {
        state.isLoading = false;
        state.successMessage = 'Payment processed successfully!';
        state.error = null;
      })
      .addCase(payMemberFine.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string || 'Payment verification failed';
      });
  },
});

export const { clearPaymentsError, clearSuccessMessage, clearFines } = paymentsSlice.actions;
export default paymentsSlice.reducer;
