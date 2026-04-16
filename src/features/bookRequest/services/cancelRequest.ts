import httpClient from "../../../api/httpClient";
import { API_END_POINTS } from "../../../api/httpEndPoints";

export const cancelRequestAPI = async (id: string) => {
  const url = API_END_POINTS.BookRequest.Cancel.replace(":id", id);
  const response = await httpClient.put(url); 
  return response.data;
};
