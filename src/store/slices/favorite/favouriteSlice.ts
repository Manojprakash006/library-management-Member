import { createSlice } from "@reduxjs/toolkit";
import { fetchFavourites, toggleFavourite } from "../../../features/favourites/thunks/favouriteThunk";

interface FavouriteState {
  favourites: any[];
  loading: boolean;
}

const initialState: FavouriteState = {
  favourites: [],
  loading: false,
};

const favouriteSlice = createSlice({
  name: "favourites",
  initialState,
  reducers: {},
  
  extraReducers: (builder) => {
    builder
      .addCase(fetchFavourites.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchFavourites.fulfilled, (state, action) => {
        state.loading = false;
        state.favourites = action.payload;
      })
      .addCase(toggleFavourite.fulfilled, (state, action) => {
        const { bookId, status } = action.payload;

        if (status === "added") {
        } else {
          state.favourites = state.favourites.filter(
            (b) => b._id !== bookId
          );
        }
      });
  },
});

export default favouriteSlice.reducer;