import { createAsyncThunk } from '@reduxjs/toolkit';
import { getMemberFinesApi, verifyPaymentApi } from '../services/paymentService';

export const fetchMemberFines = createAsyncThunk(
  'payments/fetchMemberFines',
  async (memberId: string, { rejectWithValue }) => {
    try {
      const response = await getMemberFinesApi(memberId);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch fines');
    }
  }
);

export const payMemberFine = createAsyncThunk(
  'payments/payMemberFine',
  async ({ fineId, data }: { fineId: string; data: any }, { rejectWithValue }) => {
    try {
      const response = await verifyPaymentApi({
        fineId,
        ...data
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Payment verification failed');
    }
  }
);
