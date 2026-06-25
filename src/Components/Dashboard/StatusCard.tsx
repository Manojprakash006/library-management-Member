
import booksIcon from "../../assets/bookcard.png";
import pendingIcon from "../../assets/clockcard.png";
import reserveIcon from "../../assets/calendorcard.png";
import overdueIcon from "../../assets/notcard.png";
import fineIcon from "../../assets/dollrcard.png";
import { FONTS} from "../../UiConstants";
import { useAppSelector } from "../../store/hooks";

const StatusCard = () => {

  const { dashboardStats } = useAppSelector((state) => state.dashboard);
  const { data: myBooks } = useAppSelector((state) => state.myBooks);
  const requests = useAppSelector((state) => state.recentRequests.data);

  const totalMyBooks = myBooks?.filter((book) => book.status !== "Returned").length || 0;
  const pendingCount = requests?.filter((book) => book.status === "PENDING").length || 0;

const cards = [
  {
    title: "Books Issued",
    value: dashboardStats.issuedBooks,
    subtitle: `${dashboardStats.takingHome} home + ${dashboardStats.inLibrary} in library`,
    icon: booksIcon,
    bg: "bg-gradient-to-bl from-[#1B69FB] to-[#153776]",
  },
  {
    title: "Pending Requests",
    value: pendingCount,
    subtitle: "Awaiting approval",
    icon: pendingIcon,
    bg: "bg-gradient-to-tr from-[#FF6702] to-[#B94914]",
  },
  {
    title: "Active Reading",
    value: totalMyBooks,
    subtitle: "In queue",
    icon: reserveIcon,
    bg: "bg-gradient-to-bl from-[#BB80EA] to-[#720CBB]",
  },
  {
    title: "Overdue Books",
    value: dashboardStats.overdueBooks,
    subtitle: "Please return soon!",
    icon: overdueIcon,
    bg: "bg-gradient-to-br from-[#FA5A63] to-[#CB0F18]",
  },
  {
    title: "Total Fines",
    value: dashboardStats.totalFines,
    subtitle: "₹10 per day overdue",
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
             flex flex-col justify-between hover:shadow-lg transition-all duration-300`}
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
                className=" leading-tight"
                style={{ ...FONTS.cardheading }}
              >
                {item.title}
              </p>

              <p
                className=" opacity-90 leading-tight mt-1"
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