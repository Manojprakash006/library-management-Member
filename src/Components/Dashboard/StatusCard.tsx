
import booksIcon from "../../assets/bookcard.png";
import pendingIcon from "../../assets/clockcard.png";
import reserveIcon from "../../assets/calendorcard.png";
import overdueIcon from "../../assets/notcard.png";
import fineIcon from "../../assets/dollrcard.png";
import { FONTS} from "../../UiConstants";
import { useEffect } from "react";
import { fetchDashboardData } from "../../features/dashboard/thunks/dashboardThunk";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchOverdueBooksData } from "../../features/dashboard/thunks/overDueBooksThunk";
import { fetchRecentRequestData } from "../../features/dashboard/thunks/recentRequestThunk";
import { fetchBrowseBooksData } from "../../features/browseBooks/thunks/browseBooksThunk";
import { fetchborrowedBooksData } from "../../features/dashboard/thunks/borrowedBooksThuk";

const StatusCard = () => {

  const dispatch = useAppDispatch();
  const { dashboardStats, status } = useAppSelector((state) => state.dashboard);
  const { data: overdueBooks = [] } = useAppSelector((state) => state.overDueBooks);
  console.log("Overdue State:", useAppSelector((state) => state));

  useEffect(() => {
    console.log("Calling api once");
    if(status === "idle") {
      dispatch(fetchDashboardData());
      dispatch(fetchOverdueBooksData()); 
      dispatch(fetchRecentRequestData());
      dispatch(fetchborrowedBooksData());
      dispatch(fetchBrowseBooksData());
    }
  }, [dispatch, status])

const cards = [
  {
    title: "Books Issued",
    value: dashboardStats.issuedBooks,
    subtitle: "5 home + 2 in library",
    icon: booksIcon,
    bg: "bg-gradient-to-bl from-[#1B69FB] to-[#153776]",
  },
  {
    title: "Pending Requests",
    value: dashboardStats.pendingRequests,
    subtitle: "Awaiting approval",
    icon: pendingIcon,
    bg: "bg-gradient-to-tr from-[#FF6702] to-[#B94914]",
  },
  {
    title: "Active Reservations",
    value: dashboardStats.activeReservations,
    subtitle: "In queue",
    icon: reserveIcon,
    bg: "bg-gradient-to-bl from-[#BB80EA] to-[#720CBB]",
  },
  {
    title: "Overdue Books",
    value: overdueBooks.length,
    subtitle: "Please return soon!",
    icon: overdueIcon,
    bg: "bg-gradient-to-br from-[#FA5A63] to-[#CB0F18]",
  },
  {
    title: "Total Fines",
    value: dashboardStats.totalFines,
    subtitle: "₹5 per day overdue",
    icon: fineIcon,
    bg: "bg-gradient-to-bl from-[#EB1081] to-[#B50F65]",
  },
];


  return (
    
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {cards.map((item, index) => (
          <div
            key={index}
            className={`${item.bg} text-white rounded-xl p-6
             w-full min-h-37.5
             flex flex-col justify-between`}
          >
            <div className="flex justify-between items-start">
              <img
                src={item.icon}
                className="w-8 h-8"
                alt=""
                aria-hidden="true"
              />

              <span className="text-3xl font-bold leading-tight">
                {item.value}
              </span>
            </div>

            <div className="mt-3">
              <p
                className="text-base font-medium leading-tight"
                style={{ ...FONTS.cardheading }}
              >
                {item.title}
              </p>

              <p
                className="text-sm opacity-90 leading-tight mt-1"
                style={{ ...FONTS.cardsub_heading }}
              >
                {item.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
   
  );
}

export default StatusCard