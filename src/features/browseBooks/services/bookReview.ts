import httpClient from "../../../api/httpClient";
import { API_END_POINTS } from "../../../api/httpEndPoints";

export const getBookReviewsAPI = async (bookId: string) => {
    const response = await httpClient.get(`${API_END_POINTS.browseBooks.bookReviews}/${bookId}`);
    return response;
}