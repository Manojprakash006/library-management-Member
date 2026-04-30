import httpClient from "../../../api/httpClient";
import { API_END_POINTS } from "../../../api/httpEndPoints"

export const getBrowseBooksApi = async (page: number = 1, limit: number = 10, search: string = "") => {
    const response = await httpClient.get(`${API_END_POINTS.browseBooks.browseBooks}?page=${page}&limit=${limit}&search=${search}`);
    return response.data;
};

