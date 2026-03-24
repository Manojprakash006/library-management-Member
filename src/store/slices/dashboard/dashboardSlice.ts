import { createSlice } from "@reduxjs/toolkit";
import { fetchDashboardData, fetchOverdueBooksData } from "../../../features/dashboard/thunks/dashboardThunk";

const initialState = {
    
  dashboardStats : {
    issuedBooks: 0,
    pendingRequests: 0,
    newArrivals: 0,
    overdueBooks: 0,
    totalFines: 0,
    loading: false,
  },

  overdueBooks : {
    loading: false,
    data: [] as {
      _id: string;
      bookId: {
        rackNumber: string,
        title: string,
        description: string,
      };
      bookRequestId: string,
      dueDate: string,
      overDue: number,
    }[]
  }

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
            console.log("Payload on slice: ",action.payload);
            state.dashboardStats.pendingRequests = action.payload.pendingRequests;
            state.dashboardStats.newArrivals = action.payload.newArrivals;
            state.dashboardStats.overdueBooks = action.payload.overdueBooks;
            state.dashboardStats.totalFines = action.payload.totalFines;
        })
        .addCase(fetchDashboardData.rejected, (state) => {
            state.dashboardStats.loading =false;
        })

        // For overdueBooks
        .addCase(fetchOverdueBooksData.pending, (state) => {
          state.overdueBooks.loading = true;
        })
        .addCase(fetchOverdueBooksData.fulfilled, (state, action) => {
          state.overdueBooks.loading = false;
          state.overdueBooks.data = action.payload;
        })
        .addCase(fetchOverdueBooksData.rejected, (state) => {
          state.overdueBooks.loading = false;
        })

    }
});

export default dashboardSlice.reducer;