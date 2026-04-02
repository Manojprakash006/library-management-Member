
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Book } from "../../DataTypes/type";

interface FavouriteState {
  favourites: Book[];
}

const initialState: FavouriteState = {
  favourites: [],
};

const favouriteSlice = createSlice({
  name: "favourites",
  initialState,
  reducers: {
    addFavourite: (state, action: PayloadAction<Book>) => {
      const exists = state.favourites.find(
        (book) => book.title === action.payload.title,
      );
      if (!exists) {
        state.favourites.push(action.payload);
      }
    },

    removeFavourite: (state, action: PayloadAction<string>) => {
      state.favourites = state.favourites.filter(
        (book) => book.title !== action.payload,
      );
    },
  },
});

export const { addFavourite, removeFavourite } = favouriteSlice.actions;
export default favouriteSlice.reducer;
