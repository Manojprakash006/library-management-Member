

import blueheart from "../assets/blueheart.png";

import request from "../assets/request.png";
import profile from "../assets/profile.png";
import send from "../assets/send.png";

import { FONTS, COLORS,} from "../UiConstants";
import BookGrid from "../Components/BrowseBooks/BookGrid";
import { useState } from "react";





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

  const [searchText, setSearchText] = useState("");
  
  return (
    <div className=" bg-white p-4  space-y-2  sm:p-6">
      <div className="flex items-center gap-3 -ml-9">
        <img src={blueheart} alt="icon" className="w-6 h-6" />
        <h1
          className="text-xl font-semibold"
          style={{
            ...FONTS.page_heading,
            color: COLORS.black1,
          }}
        >
          Favourites
        </h1>
      </div>

      <div className="mt-4">
        <BookGrid
          onView={() => {}}
          onRequest={() => {}}
          isFavouritePage={true}
          searchText={searchText}
        />
      </div>

     
      <div className="space-y-4 pt-4  -mx-3 sm:-mx-4 md:-mx-6 px-3 sm:px-4 md:px-6 ">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 ">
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
    </div>
  );
}
