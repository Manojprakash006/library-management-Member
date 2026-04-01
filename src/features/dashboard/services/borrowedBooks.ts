import httpClient from "../../../api/httpClient";
import { API_END_POINTS } from "../../../api/httpEndPoints";

export const getBorrowedBookstAPI = async () => {
  const response = await httpClient.get(API_END_POINTS.dashboard.borrowedBooks);
  return response.data;
}