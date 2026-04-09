import httpClient from "../../../api/httpClient";
import { API_END_POINTS } from "../../../api/httpEndPoints";

export const getMyBooksAPI = async () => {
  const response = await httpClient.get(API_END_POINTS.myBooks.myBooks);
  return response.data.data;
}