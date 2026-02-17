// import heart from "../assets/heart.png";
// import star from "../assets/star.png";
// import send from "../assets/send.png";
// import request from "../assets/request.png";
// import profile from "../assets/profile.png";
// import blueheart from "../assets/blueheart.png";

// type Book = {
//   title: string;
//   author: string;
//   category: string;
//   rack: string;
//   available: number;
//   rating: number;
// };

// const books: Book[] = [
//   {
//     title: "The Pragmatic Programmer",
//     author: "by Steve McConnell",
//     category: "Software Engineering",
//     rack: "Rack B-03",
//     available: 3,
//     rating: 4.9,
//   },
//   {
//     title: "Code Complete",
//     author: "by Steve McConnell",
//     category: "Software Engineering",
//     rack: "Rack B-04",
//     available: 2,
//     rating: 4.8,
//   },
//   {
//     title: "Working Effectively with Legacy Code",
//     author: "by Steve McConnell",
//     category: "Software Engineering",
//     rack: "Rack B-06",
//     available: 2,
//     rating: 4.7,
//   },

//   {
//     title: "System Design Interview",
//     author: "by Steve McConnell",
//     category: "Software Engineering",
//     rack: "Rack B-08",
//     available: 3,
//     rating: 4.8,
//   },
//   {
//     title: "Designing Data-Intensive Applications",
//     author: "by Steve McConnell",
//     category: "Software Engineering",
//     rack: "Rack B-02",
//     available: 3,
//     rating: 4.9,
//   },
//   {
//     title: "The Phoenix Project",
//     author: "by Steve McConnell",
//     category: "Software Engineering",
//     rack: "Rack B-10",
//     available: 2,
//     rating: 4.6,
//   },
// ];

// const stats = [
//   {
//     id: 1,
//     value: "12",
//     label: "Books Read",
//     icon: request,
//     bg: "bg-green-100",
//     border: "border-green-300",
//     iconBg: "bg-green-500",
//     text: "text-green-700",
//     subText: "text-green-600",
//   },
//   {
//     id: 2,
//     value: "18",
//     label: "Total Requests",
//     icon: send,
//     bg: "bg-blue-100",
//     border: "border-blue-300",
//     iconBg: "bg-blue-500",
//     text: "text-blue-700",
//     subText: "text-blue-600",
//   },
//   {
//     id: 3,
//     value: "Jan 2024",
//     label: "Member Since",
//     icon: profile,
//     bg: "bg-purple-100",
//     border: "border-purple-300",
//     iconBg: "bg-purple-500",
//     text: "text-purple-700",
//     subText: "text-purple-600",
//   },
// ];

// export default function BrowseBooks() {
//   return (
//     <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
//       {/* PAGE TITLE */}
//       <div className="mb-6 flex items-center gap-3 flex-wrap">
//         <img src={blueheart} alt="icon" className="w-7 h-7" />
//         <h1 className="text-xl font-semibold">Favourite</h1>
//       </div>
//       {/* BOOKS GRID */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {books.map((book, index) => (
//           <div
//             key={index}
//             className="rounded-xl bg-white p-5 shadow-[0_0_4px_0_rgba(0,0,0,0.25)]"
//           >
//             {/* TOP */}
//             <div className="flex justify-between">
//               <div>
//                 <h2 className="text-lg font-semibold">{book.title}</h2>
//                 <p className="text-sm text-gray-500">{book.author}</p>
//               </div>
//               <img src={heart} alt="fav" className="w-6 h-6" />
//             </div>

//             {/* RATING */}
//             <div className="flex items-center mt-2">
//               {[...Array(5)].map((_, i) => (
//                 <img key={i} src={star} className="w-4 h-4" />
//               ))}
//               <span className="ml-2 text-sm text-gray-600">{book.rating}</span>
//             </div>

//             {/* TAGS */}
//             <div className="mt-3 flex gap-2 flex-wrap">
//               <span className="rounded-lg bg-purple-100 px-3 py-1 text-xs text-purple-700">
//                 {book.category}
//               </span>
//               <span className="rounded-lg bg-[#DCE3FF] px-3 py-1 text-xs text-gray-600">
//                 {book.rack}
//               </span>
//             </div>

//             {/* BOTTOM */}
//             <div className="mt-3">
//               <p className="text-sm">
//                 <span className="text-green-500">
//                   {book.available} available
//                 </span>
//                 <span className="text-gray-400 ml-1">of 5</span>
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* STATS */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
//         {stats.map((item) => (
//           <div
//             key={item.id}
//             className={`flex items-center gap-3 ${item.bg} ${item.border} border px-5 py-3 rounded-xl`}
//           >
//             <div className={`${item.iconBg} p-2 rounded-full`}>
//               <img src={item.icon} className="w-4 h-4" />
//             </div>
//             <div>
//               <p className={`text-lg font-semibold ${item.text}`}>
//                 {item.value}
//               </p>
//               <p className={`text-xs ${item.subText}`}>{item.label}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// import heart from "../assets/heart.png";
// import star from "../assets/star.png";
// import send from "../assets/send.png";
// import request from "../assets/request.png";
// import profile from "../assets/profile.png";
// import blueheart from "../assets/blueheart.png";

// type Book = {
//   title: string;
//   author: string;
//   category: string;
//   rack: string;
//   available: number;
//   rating: number;
// };

// const books: Book[] = [
//   {
//     title: "The Pragmatic Programmer",
//     author: "by Steve McConnell",
//     category: "Software Engineering",
//     rack: "Rack B-03",
//     available: 3,
//     rating: 4.9,
//   },
//   {
//     title: "Code Complete",
//     author: "by Steve McConnell",
//     category: "Software Engineering",
//     rack: "Rack B-04",
//     available: 2,
//     rating: 4.8,
//   },
//   {
//     title: "Working Effectively with Legacy Code",
//     author: "by Steve McConnell",
//     category: "Software Engineering",
//     rack: "Rack B-06",
//     available: 2,
//     rating: 4.7,
//   },
//   {
//     title: "System Design Interview",
//     author: "by Steve McConnell",
//     category: "Software Engineering",
//     rack: "Rack B-08",
//     available: 3,
//     rating: 4.8,
//   },
//   {
//     title: "Designing Data-Intensive Applications",
//     author: "by Steve McConnell",
//     category: "Software Engineering",
//     rack: "Rack B-02",
//     available: 3,
//     rating: 4.9,
//   },
//   {
//     title: "The Phoenix Project",
//     author: "by Steve McConnell",
//     category: "Software Engineering",
//     rack: "Rack B-10",
//     available: 2,
//     rating: 4.6,
//   },
// ];

// const stats = [
//   {
//     id: 1,
//     value: "12",
//     label: "Books Read",
//     icon: request,
//     bg: "bg-green-100",
//     border: "border-green-300",
//     iconBg: "bg-green-500",
//     text: "text-green-700",
//     subText: "text-green-600",
//   },
//   {
//     id: 2,
//     value: "18",
//     label: "Total Requests",
//     icon: send,
//     bg: "bg-blue-100",
//     border: "border-blue-300",
//     iconBg: "bg-blue-500",
//     text: "text-blue-700",
//     subText: "text-blue-600",
//   },
//   {
//     id: 3,
//     value: "Jan 2024",
//     label: "Member Since",
//     icon: profile,
//     bg: "bg-purple-100",
//     border: "border-purple-300",
//     iconBg: "bg-purple-500",
//     text: "text-purple-700",
//     subText: "text-purple-600",
//   },
// ];

// export default function BrowseBooks() {
//   return (
//     <div className="min-h-screen bg-gray-50 px-4 py-6 sm:px-6 lg:px-8">
//       {/* Page Title */}
//       <div className="mb-6 flex items-center gap-3">
//         <img src={blueheart} alt="Favorite" className="h-6 w-6 sm:h-7 sm:w-7" />
//         <h1 className="text-lg font-semibold text-gray-900 sm:text-xl">
//           Favorite Books
//         </h1>
//       </div>

//       {/* Books Grid - Responsive: 1 col mobile, 2 col tablet, 3 col desktop */}
//       <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:gap-6">
//         {books.map((book, index) => (
//           <div
//             key={index}
//             className="flex flex-col rounded-xl bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-shadow hover:shadow-[0_4px_12px_rgba(0,0,0,0.12)]"
//           >
//             {/* Book Header */}
//             <div className="flex items-start justify-between gap-3">
//               <div className="min-w-0 flex-1">
//                 <h2 className="line-clamp-2 text-base font-semibold text-gray-900 sm:text-lg">
//                   {book.title}
//                 </h2>
//                 <p className="mt-0.5 truncate text-xs text-gray-500 sm:text-sm">
//                   {book.author}
//                 </p>
//               </div>
//               <button
//                 className="flex-shrink-0 rounded-full p-1.5 hover:bg-gray-100"
//                 aria-label="Add to favorites"
//               >
//                 <img src={heart} alt="" className="h-5 w-5 sm:h-6 sm:w-6" />
//               </button>
//             </div>

//             {/* Rating */}
//             <div className="mt-3 flex items-center">
//               <div className="flex gap-0.5">
//                 {[...Array(5)].map((_, i) => (
//                   <img
//                     key={i}
//                     src={star}
//                     alt=""
//                     className="h-3.5 w-3.5 sm:h-4 sm:w-4"
//                   />
//                 ))}
//               </div>
//               <span className="ml-2 text-xs font-medium text-gray-700 sm:text-sm">
//                 {book.rating}
//               </span>
//             </div>

//             {/* Tags */}
//             <div className="mt-3 flex flex-wrap gap-2">
//               <span className="rounded-lg bg-purple-100 px-2.5 py-1 text-xs font-medium text-purple-700 sm:px-3">
//                 {book.category}
//               </span>
//               <span className="rounded-lg bg-[#DCE3FF] px-2.5 py-1 text-xs font-medium text-gray-700 sm:px-3">
//                 {book.rack}
//               </span>
//             </div>

//             {/* Availability */}
//             <div className="mt-4">
//               <p className="text-xs sm:text-sm">
//                 <span className="font-medium text-green-600">
//                   {book.available} available
//                 </span>
//                 <span className="ml-1 text-gray-400">of 5</span>
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Stats Cards - Responsive: 1 col mobile, 3 col tablet+ */}
//       <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
//         {stats.map((item) => (
//           <div
//             key={item.id}
//             className={`flex items-center gap-3 rounded-xl border ${item.bg} ${item.border} px-4 py-3.5 sm:px-5 sm:py-4`}
//           >
//             <div className={`${item.iconBg} rounded-full p-2 sm:p-2.5`}>
//               <img src={item.icon} alt="" className="h-4 w-4 sm:h-5 sm:w-5" />
//             </div>
//             <div className="min-w-0 flex-1">
//               <p className={`text-base font-semibold sm:text-lg ${item.text}`}>
//                 {item.value}
//               </p>
//               <p className={`text-xs truncate sm:text-sm ${item.subText}`}>
//                 {item.label}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// Simplified version: popups, search bar, and filter removed — UI unchanged otherwise
import heart from "../assets/heart.png";
import star from "../assets/star.png";
import request from "../assets/request.png";
import profile from "../assets/profile.png";
import send from "../assets/send.png";
import booksIcon from "../assets/bookcard.png";
import pendingIcon from "../assets/clockcard.png";
import reserveIcon from "../assets/calendorcard.png";
import overdueIcon from "../assets/notcard.png";
import fineIcon from "../assets/dollrcard.png";
import { FONTS, COLORS, BACKGROUND } from "../UiConstants";

type Book = {
  title: string;
  author: string;
  category: string;
  rack: string;
  available: number;
  rating: number;
};

const cards = [
  {
    title: "Books Issued",
    value: "7",
    subtitle: "5 home + 2 in library",
    icon: booksIcon,
    bg: "bg-gradient-to-bl from-[#1B69FB] to-[#153776]",
  },
  {
    title: "Pending Requests",
    value: "2",
    subtitle: "Awaiting approval",
    icon: pendingIcon,
    bg: "bg-gradient-to-tr from-[#FF6702] to-[#B94914]",
  },
  {
    title: "Active Reservations",
    value: "1",
    subtitle: "In queue",
    icon: reserveIcon,
    bg: "bg-gradient-to-bl from-[#BB80EA] to-[#720CBB]",
  },
  {
    title: "Overdue Books",
    value: "4",
    subtitle: "Please return soon!",
    icon: overdueIcon,
    bg: "bg-gradient-to-br from-[#FA5A63] to-[#CB0F18]",
  },
  {
    title: "Total Fines",
    value: "₹215",
    subtitle: "₹5 per day overdue",
    icon: fineIcon,
    bg: "bg-gradient-to-bl from-[#EB1081] to-[#B50F65]",
  },
];

const books: Book[] = [
  {
    title: "The Pragmatic Programmer",
    author: "by Steve McConnell",
    category: "Software Engineering",
    rack: "Rack B-03",
    available: 3,
    rating: 4.9,
  },
  {
    title: "Code Complete",
    author: "by Steve McConnell",
    category: "Software Engineering",
    rack: "Rack B-04",
    available: 2,
    rating: 4.8,
  },
  {
    title: "Working Effectively with Legacy Code",
    author: "by Steve McConnell",
    category: "Software Engineering",
    rack: "Rack B-06",
    available: 2,
    rating: 4.7,
  },
  {
    title: "System Design Interview",
    author: "by Steve McConnell",
    category: "Software Engineering",
    rack: "Rack B-08",
    available: 3,
    rating: 4.8,
  },
  {
    title: "Designing Data-Intensive Applications",
    author: "by Steve McConnell",
    category: "Software Engineering",
    rack: "Rack B-02",
    available: 3,
    rating: 4.9,
  },
  {
    title: "The Phoenix Project",
    author: "by Steve McConnell",
    category: "Software Engineering",
    rack: "Rack B-10",
    available: 2,
    rating: 4.6,
  },
];

const stats = [
  {
    id: 1,
    value: "12",
    label: "Books Read",
    icon: request,
    bg: "bg-green-100",
    border: "border-green-300",
    iconBg: "bg-green-500",
    text: "text-green-700",
    subText: "text-green-600",
  },
  {
    id: 2,
    value: "18",
    label: "Total Requests",
    icon: send,
    bg: "bg-blue-100",
    border: "border-blue-300",
    iconBg: "bg-blue-500",
    text: "text-blue-700",
    subText: "text-blue-600",
  },
  {
    id: 3,
    value: "Jan 2024",
    label: "Member Since",
    icon: profile,
    bg: "bg-purple-100",
    border: "border-purple-300",
    iconBg: "bg-purple-500",
    text: "text-purple-700",
    subText: "text-purple-600",
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-white p-4 sm:p-6">
      {/* Top cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {cards.map((item, index) => (
          <div
            key={index}
            className={`${item.bg} text-white rounded-xl p-3 mx-auto sm:mx-0 flex flex-col w-60 h-35 justify-between`}
          >
            <div className="flex justify-between items-start">
              <img src={item.icon} className="w-7 h-7" alt="" />
              <span className="text-2xl font-bold leading-tight">
                {item.value}
              </span>
            </div>
            <div className="mt-2">
              <p
                className="text-sm font-medium"
                style={{ ...FONTS.cardheading }}
              >
                {item.title}
              </p>
              <p
                className="text-xs opacity-90 mt-0.5"
                style={{ ...FONTS.cardsub_heading }}
              >
                {item.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Books grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {books.map((book, index) => (
          <div
            key={index}
            className="rounded-xl bg-[#F9FAFB] p-5 shadow-[0_0_4px_0_rgba(0,0,0,0.25)]"
          >
            <div className="flex justify-between">
              <div>
                <h2
                  style={{
                    ...FONTS.browseBooks_cardhead,
                    color: COLORS.black1,
                  }}
                >
                  {book.title}
                </h2>
                <p
                  className="text-sm"
                  style={{ ...FONTS.section_column2, color: COLORS.sub_head }}
                >
                  {book.author}
                </p>
              </div>
              <img src={heart} alt="heart" className="w-6 h-6" />
            </div>

            <div className="flex items-center mt-2">
              {[...Array(5)].map((_, i) => (
                <img key={i} src={star} className="w-4 h-4" />
              ))}
              <span className="ml-2 text-sm" style={{ color: COLORS.close }}>
                {book.rating}
              </span>
            </div>

            <div className="mt-3 flex gap-2 flex-wrap">
              <span
                className="rounded-lg px-3 py-1 text-xs"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.sf_purple,
                  background: BACKGROUND.bg_litepink2,
                }}
              >
                {book.category}
              </span>
              <span
                className="rounded-lg px-3 py-1 text-xs"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.sf_blue,
                  background: BACKGROUND.bg_lightblue1,
                }}
              >
                {book.rack}
              </span>
            </div>

            <div className="mt-3 flex justify-between items-center">
              <p className="text-sm">
                <span style={{ ...FONTS.overdue_sub3, color: COLORS.green }}>
                  {book.available} available
                </span>
                <span
                  className="ml-1"
                  style={{ ...FONTS.overdue_sub3, color: COLORS.gray3 }}
                >
                  of 5
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        {stats.map((item) => (
          <div
            key={item.id}
            className={`flex items-center gap-3 ${item.bg} ${item.border} border px-5 py-3 rounded-xl`}
          >
            <div className={`${item.iconBg} p-2 rounded-full`}>
              <img src={item.icon} className="w-6 h-6" />
            </div>
            <div>
              <p
                className={`text-lg font-semibold ${item.text}`}
                style={{ ...FONTS.value }}
              >
                {item.value}
              </p>
              <p
                className={`text-xs ${item.subText}`}
                style={{ ...FONTS.section_column2 }}
              >
                {item.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
