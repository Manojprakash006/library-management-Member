export const API_END_POINTS = {

  auth: {
    // login: "/library/members/auth/login",
    register: "/library/members/auth/register",
    // logout: "/library/members/auth/logout",
  },

  books: {
    getAll: "/",
    create: "/",
    // dashboardStats: "/library/members/member-dashboard/stats",
    // overDueBooks: "books/requests",
  },
  member: {
    browseBooks: "/library/books/books",
    footerStats: "/library/members/members/me",
    dashboardCards: "library/members/member-dashboard/stats",
    overDueBooks: "library/members/member-dashboard/overdue-books",
    recentRequest: "library/members/member-dashboard/recent-requests"
  },

  request: {
    bookRequest: "/library/requests/requests",
  }

}