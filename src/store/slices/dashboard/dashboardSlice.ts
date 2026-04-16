import { createSlice } from "@reduxjs/toolkit";
import { fetchDashboardData } from "../../../features/dashboard/thunks/dashboardThunk";

const initialState = {
  dashboardStats: {
    issuedBooks: 0,
    pendingRequests: 0,
    activeReservations: 0,
    overdueBooks: 0,
    totalFines: 0,
    loading: false,
    takingHome: 0,
    inLibrary: 0,
  },
  status: "idle",

};

const dashboardSlice = createSlice({
    name: "dashboard",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder

        // for dashboard stats
        .addCase(fetchDashboardData.pending, (state)=> {
            state.dashboardStats.loading = true;
        }) 
        .addCase(fetchDashboardData.fulfilled, (state, action) => {
            state.dashboardStats.loading = false;
            state.dashboardStats.issuedBooks = action.payload.issuedBooks;
            state.dashboardStats.pendingRequests = action.payload.pendingRequests;
            state.dashboardStats.activeReservations = action.payload.activeReservations;
            state.dashboardStats.overdueBooks = action.payload.overdueBooks;
            state.dashboardStats.totalFines = action.payload.totalFines;
            state.dashboardStats.takingHome = action.payload.takingHome;
            state.dashboardStats.inLibrary = action.payload.inLibrary;
        })
        .addCase(fetchDashboardData.rejected, (state) => {
            state.dashboardStats.loading =false;
        })

    }
});

export default dashboardSlice.reducer;