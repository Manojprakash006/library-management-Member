import httpClient from "../../../api/httpClient";
import { API_END_POINTS } from "../../../api/httpEndPoints";

export const postBookRequestApi = async (data: any) => {
    const response = await httpClient.post(API_END_POINTS.request.bookRequest, data);
    return response.data;
}