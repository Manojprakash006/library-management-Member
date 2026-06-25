export const API_END_POINTS = {

  auth: {
    register: "/library/members/auth/register",
        logout: "/library/members/auth/logout",

  },

  dashboard: {
    dashboardCards: "library/members/member-dashboard/stats",
    footerStats: "/library/members/members/me",
    overDueBooks: "library/members/member-dashboard/overdue-books",
    recentRequest: "library/members/member-dashboard/recent-requests",
    borrowedBooks: "/library/members/member-dashboard/borrowed-books"
  },

  browseBooks: {
    browseBooks: "/library/books/books",
    bookRequest: "/library/requests/requests",
    bookReviews: "library/members/member-dashboard/book-reviews",
    likesCount: "library/books/books"
  },

  myBooks: {
    myBooks: "/library/members/member-dashboard/my-books",
    renewBook: "/library/members/member-dashboard/renew-book",
    writeReview: "/library/books/books/reviews",
  },

  history: {
    memberHistory: "/library/members/member-history/history",
    borrowAgain: "/library/members/member-history/request-again",
    editReview: "library/members/member-dashboard/update-review",
    myReviews: "library/members/member-dashboard/my-reviews",
  },

  favourite: {
    toggleFavouriteBooks: "/library/members/favourites/toggle",
    getFavouriteBooks: "/library/members/favourites",
  },

   Notifications: {
    getAll: "/library/members/notifications/member/unread",
    get: "/library/members/notifications/member/my-notifications",
    Read: "/library/members/notifications/:id/read",
    markallread: "/library/members/notifications/mark-all-read",
    subscribePush: "/library/members/notifications/subscribe-push",
  },

  BookRequest: {
    Cancel: "/library/requests/requests/:id/cancel",
  },

  payments: {
    get: "/library/payments/fines/member/:id",
    createPayment: "/library/payments/fines/:id/create-razorpay-order",
    verifyPayment: "/library/payments/fines/verify-razorpay-payment",
  },

  myProgress : {
    getSummaryCards: "/library/members/member-progress/summary",
    damageHistory: "library/members/member-progress/damage-history",
    readingActivity: "library/members/member-progress/reading-activity",
    finePayments: "library/members/member-progress/fine-payments",
    overdueBooks: "library/members/member-progress/overdue-books",
    achievements: "library/members/member-progress/achievements",
  }

}