import httpClient from "../../../api/httpClient";
import { API_END_POINTS } from "../../../api/httpEndPoints";

export const getDashboardCardsApi = async () => {
  const response = await httpClient.get(API_END_POINTS.dashboard.dashboardCards);
  return response.data;
}