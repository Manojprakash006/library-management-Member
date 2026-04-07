import httpClient from "../../../api/httpClient";
import { API_END_POINTS } from "../../../api/httpEndPoints";

export const postwriteReviewAPI = async (data: any) => {
  const response = await httpClient.post(API_END_POINTS.myBooks.writeReview, data);
  return response.data;
}