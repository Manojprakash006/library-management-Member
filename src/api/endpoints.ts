
export const MEMBER_API_END_POINTS = {
  auth: {
     createRegister: "/api/member-auth/register",
    createLogin: "/api/member-auth/login",
    getProfile: "/api/member-auth/profile",
  },

  dashboard: {
  
    getStats:"/api/member-dashboard/stats",
    getBorrowedBooks: "/api/member-dashboard/borrowed-books",
     getOverdueBooks: "/api/member-dashboard/overdue-books",
    getRecentRequests: "/api/member-dashboard/recent-requests",
    getBookDetails: "/api/member-dashboard/book-details/:issueId",
    getMyBooks: "/api/member-dashboard/my-books",

     createReportDamage: "/api/member-dashboard/report-damage",
    createRenewBook: "/api/member-dashboard/renew-book",
    createSubmitReview: "/api/member-dashboard/submit-review",

    getNotifications: "/api/member-dashboard/notifications",
  },

  books: {
    getBrowse: "/api/member-books/browse",
     getById: "/api/member-books/:bookId",
    createRequestBook: "/api/member-books/request",
  },

  requests: {
     getMyRequests: "/api/book-requests/member/my-requests",
    deleteCancelRequest: "/api/book-requests/:id/cancel",
  },

  history: {
    getAll: "/api/member-history/history",
    createRequestAgain: "/api/member-history/request-again",
  },

  reviews: {
    getAll: "/api/member-history/reviews",
    create: "/api/member-history/reviews",
     update: "/api/member-history/reviews/:id",
     
    delete: "/api/member-history/reviews/:id",
  },

  notifications: {
    getAll: "/api/notifications/member",
    updateMarkAsRead: "/api/notifications/:id/read",
     updateMarkAllAsRead: "/api/notifications/read-all",
  },
};
