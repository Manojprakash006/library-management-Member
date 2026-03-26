import httpClient from "../../../api/httpClient";
import { API_END_POINTS } from "../../../api/httpEndPoints";

export const getFooterStatsAPI = async () => {
  const response = await httpClient.get(API_END_POINTS.dashboard.footerStats);
  return response.data;
};