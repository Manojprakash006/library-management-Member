import httpClient from "./httpClient";
import { API_END_POINTS } from "./httpEndPoints";

class Client {

  member = {
    auth: {
      // login: (data: any) => httpClient.post(API_END_POINTS.auth.login, data),
      register: (data: any) => httpClient.post(API_END_POINTS.auth.register, data),
      // logout: () => httpClient.post(API_END_POINTS.auth.logout, {}),
    },

    books: {
      getAll: () => httpClient.get(API_END_POINTS.books.getAll),
      create: (data: any) => httpClient.post(API_END_POINTS.books.create, data),
      dashboardStats: () => httpClient.get(API_END_POINTS.books.dashboardStats),
      overDueBooks: () => httpClient.get(API_END_POINTS.books.overDueBooks),
    },

    member: {
      browseBooks: () => httpClient.get(API_END_POINTS.member.browseBooks),
    },

    request: {
      bookRequest: (data: any) => httpClient.post(API_END_POINTS.request.bookRequest, data),
    }
  }
}

export default Client;