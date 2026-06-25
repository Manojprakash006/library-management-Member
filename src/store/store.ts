import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import dashboardReducer from "./slices/dashboard/dashboardSlice";
import browseBooksReducer from "./slices/browseBooks/browseBooksSlice";
import bookRequestReducer from "./slices/browseBooks/requestBooksSlice";
import memberReducer from "./slices/member/memberSlice";
import overDueBooksReducer from './slices/dashboard/overDueBooksSlice';
import recentRequestReducer from './slices/dashboard/recentRequestSlice';
import borrowBooksReducer from './slices/dashboard/borrowBooksSlice';
import notificationsReducer from "./slices/notifications/notificationsSlice";
import renewBooksReducer from './slices/myBooks/renewBooksSlice';
import favouriteReducer from "./slices/favorite/favouriteSlice";
import reviewReducer from "./slices/myBooks/reviewSlice";
import myBooksReducer from "./slices/myBooks/myBooksSlice";
import getAllReviewsReducer from "./slices/browseBooks/bookReviewsSlice";
import paymentsReducer from "./slices/paymentsSlice";
import cancelRequestReducer from "./slices/bookRequest/cancelRequestSlice";
import editReviewReducer from "./slices/history/editReviewSlice";
import getMyReviewReducer from "./slices/history/getMyReviewSlice";
import libraryInfoReducer from "./slices/libraryInfoSlice";
import memberProgressReducer from "./slices/myProgress/myProgressSlice";

export const Store = configureStore({
  reducer: {
    auth: authReducer,
    dashboard: dashboardReducer,
    browseBooks: browseBooksReducer,
    bookRequest: bookRequestReducer,
    member: memberReducer,
    overDueBooks: overDueBooksReducer,
    recentRequests: recentRequestReducer,
    borrowBooks: borrowBooksReducer,
    renewBooksSlice: renewBooksReducer,
    favourites: favouriteReducer,
    notifications: notificationsReducer,
    review: reviewReducer,
    myBooks: myBooksReducer,
    payments: paymentsReducer,
    cancelRequest: cancelRequestReducer,
    getReview: getAllReviewsReducer,
    editReview: editReviewReducer,
    getMyReview: getMyReviewReducer,
    libraryInfo: libraryInfoReducer,
    myProgress: memberProgressReducer,
  },
});

export type RootState = ReturnType<typeof Store.getState>;
export type AppDispatch = typeof Store.dispatch;