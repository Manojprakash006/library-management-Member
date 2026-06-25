import { createAsyncThunk } from "@reduxjs/toolkit";
import { memberProgressServiceApi } from "../services/memberProgressServiceApi"; 

export const fetchMemberProgressSummary = createAsyncThunk(
  "memberProgress/fetchSummary",

  async (memberId: string, thunkAPI) => {
    
    try {
      const response = await memberProgressServiceApi.getSummaryCards(memberId);
      return response;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data || "Failed to fetch progress summary"
      );
    }
  }
);

export const getDamageHistoryThunk = createAsyncThunk(
  "memberProgress/getDamageHistory",

  async (memberId: string, thunkAPI) => {

    try {
      return await memberProgressServiceApi.getDamageHistory( memberId );
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data || error.message
      );
    }
  }
);

export const getReadingActivityThunk = createAsyncThunk(
  'myProgress/readingActivity',

  async ({
    memberId, year,
  } : {
    memberId: string;
    year: number;
  }, thunkAPI ) => {

    try {

      const response = await memberProgressServiceApi.getReadingActivityApi(memberId, year);
      return response;

    } catch (error: any) {

      return thunkAPI.rejectWithValue(
        error.response?.data || error.message
      );
    }
  }
);

export const getFinePaymentsThunk = createAsyncThunk(
  'myProgress/finePayments', async (
    {
      memberId,
      year,
    }: {
      memberId: string;
      year: number;
    },
    thunkAPI
  ) => {

    try {

      const response =
        await memberProgressServiceApi.getFinePaymentsApi(
          memberId,
          year
        );

      return response;

    } catch (error: any) {

      return thunkAPI.rejectWithValue(
        error.response?.data || error.message
      );
    }
  }
);

export const getOverdueBooksThunk = createAsyncThunk(
  'myProgress/getOverdueBooks',

  async (memberId: string, thunkAPI) => {
    try {
      return await memberProgressServiceApi.getOverdueBooksApi( memberId );

    } catch (error: any) {
      return thunkAPI.rejectWithValue( error.response?.data || error.message );
    }
  }
);

export const getAchievementsThunk = createAsyncThunk(
    'myProgress/achievements',
    async (_, thunkAPI) => {

      try {
        return await memberProgressServiceApi.getAchievementsApi();
      } catch (error: any) {
        return thunkAPI.rejectWithValue(
          error.response?.data ||
          error.message
        );
      }
    }
  );