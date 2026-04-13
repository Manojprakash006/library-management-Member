import httpClient from "../../../api/httpClient";
import { API_END_POINTS } from "../../../api/httpEndPoints";

export const toggleReviewLikeApi = async (reviewId: string) => {
    const response = await httpClient.post(`${API_END_POINTS.browseBooks.likesCount}/${reviewId}/like`, {});
    return response.data;
}