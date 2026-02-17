
import heart from "../assets/heart.png";
import blueheart from "../assets/blueheart.png";
import star from "../assets/star.png";
import request from "../assets/request.png";
import profile from "../assets/profile.png";
import send from "../assets/send.png";

import { FONTS, COLORS, BACKGROUND } from "../UiConstants";

type Book = {
  title: string;
  author: string;
  category: string;
  rack: string;
  available: number;
  rating: number;
};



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
      <div className="flex items-center gap-3 px-1">
        <img src={blueheart} alt="icon" className="w-6 h-6" />
        <h1
          className="text-xl font-semibold "
          style={{
            ...FONTS.page_heading,
            color: COLORS.black1,
          }}
        >
          Favourites
        </h1>
      </div>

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

      {/* status */}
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
              <p className={` ${item.text}`} style={{ ...FONTS.value }}>
                {item.value}
              </p>
              <p
                className={` ${item.subText}`}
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
