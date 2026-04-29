import httpClient from "./httpClient";
import { API_END_POINTS } from "./httpEndPoints";

class Client {

  member = {

    auth: {
      register: (data: any) => httpClient.post(API_END_POINTS.auth.register, data),
    },

    dashboard: {
      FooterStats: () => httpClient.get(API_END_POINTS.dashboard.footerStats),
      dashboardCards: () => httpClient.get(API_END_POINTS.dashboard.dashboardCards),
      overDueBooks: () => httpClient.get(API_END_POINTS.dashboard.overDueBooks),
      RecentRequest: () => httpClient.get(API_END_POINTS.dashboard.recentRequest),
      borrowBooks: () => httpClient.get(API_END_POINTS.dashboard.borrowedBooks),
    },

    browseBooks: {
      browseBooks: () => httpClient.get(API_END_POINTS.browseBooks.browseBooks),
      bookRequest: (data: any) => httpClient.post(API_END_POINTS.browseBooks.bookRequest, data),
    },

    myBooks: {
      browseBooks: () => httpClient.get(API_END_POINTS.myBooks.myBooks),
      renewBooks: (data: any)  => httpClient.post(API_END_POINTS.myBooks.renewBook, data),
      reviewBooks: (data: any) => httpClient.post(API_END_POINTS.myBooks.writeReview, data),
    },

    history: {
      memberHistory: () => httpClient.get(API_END_POINTS.history.memberHistory),
      requestAgain: (data: any) => httpClient.post(API_END_POINTS.history.borrowAgain, data),
    },

    favourite: {
      toggleFavouriteBooks: (data: any) => httpClient.post(API_END_POINTS.favourite.toggleFavouriteBooks),
      getFavouriteBooks: () => httpClient.get(API_END_POINTS.favourite.getFavouriteBooks),
    },

    payments: {
      getFines: (memberId: string) => httpClient.get(API_END_POINTS.payments.get.replace(':id', memberId)),
      createOrder: (fineId: string) => httpClient.post(API_END_POINTS.payments.createPayment.replace(':id', fineId)),
      verifyPayment: (data: any) => httpClient.post(API_END_POINTS.payments.verifyPayment, data),
    },

    notifications: {
      subscribePush: (subscription: any) => httpClient.post(API_END_POINTS.Notifications.subscribePush, subscription),
    }
  }
}

export default Client;