import httpClient from "../../../api/httpClient";
import { API_END_POINTS } from "../../../api/httpEndPoints";

export const getRecentRequestAPI = async () => {
  const response = await httpClient.get(API_END_POINTS.member.recentRequest);
  return response.data;
}