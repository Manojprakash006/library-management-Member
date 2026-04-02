import { data } from "react-router-dom";
import httpClient from "../../../api/httpClient";
import { API_END_POINTS } from "../../../api/httpEndPoints";

export const postToggleFavouriteAPI = async (data: any) => {
  const response = await httpClient.post(API_END_POINTS.favourite.toggleFavouriteBooks, data);
  return response.data;
};

export const getFavouriteAPI = async (userId: string) => {
  const response = await httpClient.get(`${API_END_POINTS.favourite.getFavouriteBooks}/${userId}`);
  return response.data;
}

    