export const API_END_POINTS = {

  auth: {
    // login: "/library/members/auth/login",
    register: "/library/members/auth/register",
    // logout: "/library/members/auth/logout",
  },

  books: {
    getAll: "/",
    create: "/",
    dashboardStats: "/library/members/member-dashboard/stats",
    overDueBooks: "books/requests",
  },
  member: {
    browseBooks: "/library/books/books",
  },

  request: {
    bookRequest: "/library/requests/requests",
  }

}