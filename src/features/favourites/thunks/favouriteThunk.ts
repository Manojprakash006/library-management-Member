import { createAsyncThunk } from "@reduxjs/toolkit";
import { getFavouriteAPI, postToggleFavouriteAPI } from "../services/favouriteService";

export const fetchFavourites = createAsyncThunk( "favourites/fetch",
  async (userId: string) => { const response = await getFavouriteAPI(userId);
    return response;
  }
);

export const toggleFavourite = createAsyncThunk( "favourites/toggle",
  async (data: any) => { const response = await postToggleFavouriteAPI(data);
    return { ...data, status: response.data.status };
  }
);