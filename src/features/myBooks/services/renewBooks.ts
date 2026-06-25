import httpClient from "../../../api/httpClient";
import { API_END_POINTS } from "../../../api/httpEndPoints";

export const postRenewBooksAPI = async (
  data: { 
    issueId: string;
    renewDays?: number;
    reason?: string; }) => {
  const response = await httpClient.post( API_END_POINTS.myBooks.renewBook, data );
  return response.data;
};