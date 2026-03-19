import axios from "axios";
import httpClient from "../api/httpClient";
import { API_END_POINTS } from "../api/httpEndPoints";

export const getDashboardApi = async () => {
  const response = await httpClient.get(API_END_POINTS.books.dashboardStats);
  return response.data;
}

export const getOverdueBooksAPI = async () => {
  const response = await httpClient.get(API_END_POINTS.books.overDueBooks);
  return response.data;
}