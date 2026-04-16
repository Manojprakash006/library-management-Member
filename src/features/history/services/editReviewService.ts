import httpClient from "../../../api/httpClient";
import { API_END_POINTS } from "../../../api/httpEndPoints";

export const updateReviewAPI = async (
  reviewId: string,
  data: {
    rating: number;
    reviewTitle: string;
    review: string;
  }
) => {
  const response = await httpClient.put( `${API_END_POINTS.history.editReview}/${reviewId}`,
    data );

  return response.data;
};