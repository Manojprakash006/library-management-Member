import httpClient from "../../../api/httpClient";
import { API_END_POINTS } from "../../../api/httpEndPoints";

export interface Notification {
  _id: string;
  title: string;
  message: string;
  type: string;
  read: boolean;
  createdAt: string;
  updatedAt?: string;
}

export const getNotificationsApi = async () => {
  const response = await httpClient.get(API_END_POINTS.Notifications.get);
  return response.data;
}

export const getUnreadNotificationsApi = async () => {
  const response = await httpClient.get(API_END_POINTS.Notifications.getAll);
  return response.data;
}

export const markAsReadApi = async (id: string) => {
  const url = API_END_POINTS.Notifications.Read.replace(':id', id);
  const response = await httpClient.post(url, {});
  return response.data;
}

export const markAllAsReadApi = async () => {
  const response = await httpClient.post(API_END_POINTS.Notifications.markallread, {});
  return response.data;
}
