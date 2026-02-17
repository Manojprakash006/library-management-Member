import { useState } from "react";
import heart from "../assets/heart.png";
import search from "../assets/search.png";
import whitesearch from "../assets/whitesearch.png";
import filter from "../assets/filter.png";
import star from "../assets/star.png";
import send from "../assets/send.png";
import request from "../assets/request.png";
import profile from "../assets/profile.png";
import alerticon1 from "../assets/alerticon1.png";
import whitebook from "../assets/whitebook.png";
import whitetick from "../assets/whitetick.png";
import { FONTS, COLORS, BACKGROUND } from "../UiConstants";
import close from "../assets/close.png";

import booksIcon from "../assets/bookcard.png";
import pendingIcon from "../assets/clockcard.png";
import reserveIcon from "../assets/calendorcard.png";
import overdueIcon from "../assets/notcard.png";
import fineIcon from "../assets/dollrcard.png";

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
  const [searchText, setSearchText] = useState("");
  const [isBlueSearch, setIsBlueSearch] = useState(true);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [requestedBook, setRequestedBook] = useState<string | null>(null);
  const [showRequestPopup, setShowRequestPopup] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [showDetailsPopup, setShowDetailsPopup] = useState(false);

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchText.toLowerCase()) ||
      book.author.toLowerCase().includes(searchText.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-white p-4 sm:p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {cards.map((item, index) => (
          <div
            key={index}
            className={`${item.bg} text-white rounded-xl p-3  mx-auto sm:mx-0  flex flex-col w-60 h-35 justify-between`}
          >
            <div className="flex justify-between items-start">
              <img
                src={item.icon}
                className="w-7 h-7"
                alt=""
                aria-hidden="true"
              />
              <span className="text-2xl font-bold leading-tight">
                {item.value}
              </span>
            </div>
            <div className="mt-2">
              <p
                className="text-sm font-medium leading-tight"
                style={{ ...FONTS.cardheading }}
              >
                {item.title}
              </p>
              <p
                className="text-xs opacity-90 leading-tight mt-0.5"
                style={{ ...FONTS.cardsub_heading }}
              >
                {item.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="mb-6 flex items-center gap-3 flex-wrap mt-5">
        <img src={search} alt="icon" className="w-6 h-6" />
        <h1
          className="text-xl font-semibold "
          style={{
            ...FONTS.page_heading,
            color: COLORS.black1,
          }}
        >
          Browse Books
        </h1>
      </div>

      {/* Search + Filter - ONLY CHANGE: removed mx-auto and added ml-0 */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6 w-full max-w-7xl ml-0">
        <div className="relative grow">
          <input
            type="text"
            placeholder="Search by title, author or ISBN..."
            className="w-full rounded-lg shadow-[0_0_4px_0_rgba(0,0,0,0.25)] pl-10 pr-4 py-2 outline-none focus:ring-2 focus:ring-purple-500"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <img
            src={isBlueSearch ? search : whitesearch}
            alt="search"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 cursor-pointer"
            onClick={() => setIsBlueSearch(!isBlueSearch)}
          />
        </div>

        <button
          className="flex items-center justify-center gap-2 rounded-lg  px-4 py-2 w-full sm:w-auto"
          style={{
            ...FONTS.Filter,
            color: COLORS.white,
            background: BACKGROUND.bg_purple,
          }}
        >
          <img src={filter} alt="filter" className="w-5 h-5" />
          Filters
        </button>
      </div>

      {/* Books */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        style={{
          color: COLORS.white,
        }}
      >
        {filteredBooks.map((book, index) => (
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
                  className="text-sm text-gray-500"
                  style={{
                    ...FONTS.section_column2,
                    color: COLORS.sub_head,
                  }}
                >
                  {book.author}
                </p>
              </div>
              <img src={heart} alt="heart" className="w-6 h-6" />
            </div>

            {/* Rating */}
            <div className="flex items-center mt-2">
              {[...Array(5)].map((_, i) => (
                <img key={i} src={star} className="w-4 h-4" />
              ))}
              <span
                className="ml-2 text-sm "
                style={{
                  color: COLORS.close,
                }}
              >
                {book.rating}
              </span>
            </div>

            {/* Tags */}
            <div className="mt-3 flex gap-2 flex-wrap">
              <span
                className="rounded-lg bg-purple-100 px-3 py-1 text-xs text-purple-700"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.sf_purple,
                  background: BACKGROUND.bg_litepink2,
                }}
              >
                {book.category}
              </span>
              <span
                className="rounded-lg bg-[#DCE3FF] px-3 py-1 text-xs text-gray-600"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.sf_blue,
                  background: BACKGROUND.bg_lightblue1,
                }}
              >
                {book.rack}
              </span>
            </div>

            {/* Bottom Row */}
            <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <p className="text-sm">
                <span
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.green,
                  }}
                >
                  {book.available} available
                </span>
                <span
                  className="ml-1"
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.gray3,
                  }}
                >
                  of 5
                </span>
              </p>

              <div className="flex gap-3 w-full sm:w-auto">
                <button
                  className="w-full sm:w-auto border border-[#99A1AF]
 rounded-lg px-3 py-2 text-xs"
                  style={{
                    ...FONTS.section_column2,
                    color: COLORS.black1,
                  }}
                  onClick={() => {
                    setSelectedBook(book);
                    setShowDetailsPopup(true);
                  }}
                >
                  View Details
                </button>

                <button
                  className="w-full sm:w-auto bg-purple-600 text-white rounded-lg px-3 py-2 text-xs"
                  style={{
                    ...FONTS.Request,

                    background: BACKGROUND.bg_purple,
                  }}
                  onClick={() => {
                    setSelectedBook(book);
                    setShowRequestPopup(true);
                  }}
                >
                  Request Book
                </button>
              </div>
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
                style={{
                  ...FONTS.value,
                }}
              >
                {item.value}
              </p>
              <p
                className={`text-xs ${item.subText}`}
                style={{
                  ...FONTS.section_column2,
                }}
              >
                {item.label}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Details Popup */}
      {showDetailsPopup && selectedBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div
            className="w-[95%] max-w-lg rounded-xl  shadow-lg overflow-hidden"
            style={{
              background: BACKGROUND.bg_white,
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between  px-5 py-3"
              style={{
                background: BACKGROUND.browse_books,
              }}
            >
              <div className="flex items-center gap-2">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-full "
                  style={{
                    background: BACKGROUND.bg_purple,
                  }}
                >
                  <img src={whitebook} alt="book" className="h-4 w-4" />
                </div>
                <h2
                  className="font-semibold "
                  style={{
                    ...FONTS.page_heading,
                    color: COLORS.black1,
                  }}
                >
                  Book Details
                </h2>
              </div>
              <button
                onClick={() => setShowDetailsPopup(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <img src={close} alt="close" className="w-4 h-4" />
              </button>
            </div>

            {/* Content */}
            <div className="px-5 py-4 text-sm">
              <h3
                className="text-lg font-semibold"
                style={{
                  ...FONTS.sub_head1,
                }}
              >
                {selectedBook.title}
              </h3>
              <p
                className=" mb-2"
                style={{
                  color: COLORS.sub_head,
                }}
              >
                by {selectedBook.author.replace("by ", "")}
              </p>

              {/* Rating + availability */}
              <div className="flex items-center gap-4 mb-3">
                <div className="flex items-center gap-1">
                  <img src={star} alt="star" className="h-4 w-4" />
                  <span
                    style={{
                      color: COLORS.close,
                    }}
                  >
                    {selectedBook.rating}
                  </span>
                </div>
                <p
                  className=""
                  style={{
                    color: COLORS.green,
                  }}
                >
                  {selectedBook.available} of 4 available
                </p>
              </div>

              {/* Description */}
              <div
                className="rounded-lg border border-[#99A1AF1A]
     p-3 mb-5"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black2,
                  background: BACKGROUND.bg_litegray,
                }}
              >
                A comprehensive guide to becoming a pragmatic programmer with
                timeless principles.
              </div>

              {/* Info grid */}
              <div className="grid grid-cols-2 gap-y-7 gap-x-6 text-sm  ">
                <div>
                  <p
                    style={{
                      ...FONTS.overdue_sub4,
                      color: COLORS.gray,
                    }}
                  >
                    Book ID
                  </p>
                  <p
                    style={{
                      ...FONTS.Filter,
                      color: COLORS.black1,
                    }}
                  >
                    BOOK-089
                  </p>
                </div>
                <div>
                  <p
                    style={{
                      ...FONTS.overdue_sub4,
                      color: COLORS.gray,
                    }}
                  >
                    Category
                  </p>
                  <p
                    style={{
                      ...FONTS.Filter,
                      color: COLORS.black1,
                    }}
                  >
                    {selectedBook.category}
                  </p>
                </div>
                <div>
                  <p
                    style={{
                      ...FONTS.overdue_sub4,
                      color: COLORS.gray,
                    }}
                  >
                    ISBN
                  </p>
                  <p
                    style={{
                      ...FONTS.Filter,
                      color: COLORS.black1,
                    }}
                  >
                    978-0135957059
                  </p>
                </div>
                <div>
                  <p
                    style={{
                      ...FONTS.overdue_sub4,
                      color: COLORS.gray,
                    }}
                  >
                    Rack Location
                  </p>
                  <p
                    style={{
                      ...FONTS.Filter,
                      color: COLORS.black1,
                    }}
                  >
                    {selectedBook.rack}
                  </p>
                </div>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="flex gap-3 px-5 pb-5">
              <button
                onClick={() => setShowDetailsPopup(false)}
                className="w-1/2 rounded-lg border border-[#99A1AF]
 py-2"
                style={{
                  ...FONTS.section_column2,
                }}
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowDetailsPopup(false);
                  setShowRequestPopup(true);
                }}
                className="w-1/2 rounded-lg                     hover:bg-purple-700"
                style={{
                  ...FONTS.Request,
                  background: BACKGROUND.bg_purple,
                  color: COLORS.white,
                }}
              >
                Request Book
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Request Popup */}
      {showRequestPopup && selectedBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div
            className="w-[95%] max-w-lg rounded-xl 
            
            shadow-lg overflow-hidden"
            style={{
              background: BACKGROUND.bg_white,
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between  px-5 py-3 "
              style={{
                background: BACKGROUND.browse_books,
              }}
            >
              <div className="flex items-center gap-2">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-full "
                  style={{
                    background: BACKGROUND.bg_purple,
                  }}
                >
                  <img src={send} alt="request" className="h-4 w-4" />
                </div>
                <h2
                  style={{
                    ...FONTS.page_heading,
                    color: COLORS.black1,
                  }}
                >
                  Request Book
                </h2>
              </div>

              <button
                onClick={() => setShowRequestPopup(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <img src={close} alt="close" className="w-4 h-4" />
              </button>
            </div>

            {/* Info box */}
            <div className="m-4 flex gap-3 rounded-lg border border-blue-300 bg-blue-50 p-3 text-sm text-blue-700">
              <div className="mt-1">
                <img src={alerticon1} alt="info" className="h-5 w-5" />
              </div>
              <div>
                <p
                  className="font-medium mb-1"
                  style={{
                    ...FONTS.section_column2,
                    color: COLORS.blue_text,
                  }}
                >
                  Request Information
                </p>
                <p
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.blue_text,
                  }}
                >
                  Your request will be reviewed by the library staff. You'll be
                  notified via email once approved.
                </p>
              </div>
            </div>

            {/* Details */}
            <div className="px-4 text-sm space-y-2">
              <div
                className="flex justify-between gap-x-4 border-b border-[#ACACB280]
  py-2 px-4  "
              >
                <span
                  style={{
                    ...FONTS.section_column2,
                    color: COLORS.sub_head,
                  }}
                >
                  Book Title:
                </span>
                <span
                  className="font-medium"
                  style={{
                    ...FONTS.section_column3,
                    color: COLORS.black1,
                  }}
                >
                  {selectedBook.title}
                </span>
              </div>
              <div
                className="flex justify-between gap-x-4 border-b border-[#ACACB280]
 py-2 px-4"
              >
                <span
                  style={{
                    ...FONTS.section_column2,
                    color: COLORS.gray,
                  }}
                >
                  Author:
                </span>
                <span>{selectedBook.author.replace("by ", "")}</span>
              </div>
              <div
                className="flex justify-between gap-x-4 border-b border-[#ACACB280]
 py-2 px-4"
              >
                <span
                  style={{
                    ...FONTS.section_column2,
                    color: COLORS.sub_head,
                  }}
                >
                  Category:
                </span>
                <span>{selectedBook.category}</span>
              </div>
              <div
                className="flex justify-between gap-x-4 border-b border-[#ACACB280]
 py-2 px-4"
              >
                <span
                  style={{
                    ...FONTS.section_column2,
                    color: COLORS.sub_head,
                  }}
                >
                  Availability:
                </span>
                <span
                  style={{
                    ...FONTS.section_column2,
                    color: COLORS.green,
                  }}
                >
                  {selectedBook.available} of 4 available
                </span>
              </div>
              <div
                className="flex justify-between gap-x-4 border-b border-[#ACACB280]
 py-2 px-4"
              >
                <span
                  style={{
                    ...FONTS.section_column2,
                    color: COLORS.sub_head,
                  }}
                >
                  Rack Location:
                </span>
                <span
                  style={{
                    ...FONTS.section_column3,
                    color: COLORS.black1,
                  }}
                >
                  {selectedBook.rack}
                </span>
              </div>
            </div>

            {/* Request Type */}
            <div className="px-5 py-4">
              <label
                className="block  mb-1 "
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.sub_head,
                }}
              >
                Request Type
              </label>
              <input
                type="text"
                placeholder=""
                className="w-full rounded-lg shadow-[inset_0px_0px_4px_0px_rgba(0,0,0,0.25)] px-3 py-2 outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="flex gap-3 px-5 pb-5">
              <button
                onClick={() => setShowRequestPopup(false)}
                className="w-1/2 rounded-lg border border-[#99A1AF] py-2"
                style={{
                  ...FONTS.section_column2,
                }}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowRequestPopup(false);
                  setRequestedBook(selectedBook.title);
                  setShowSuccessPopup(true);
                }}
                className="w-1/2 rounded-lg bg-purple-600 py-2 text-white hover:bg-purple-700"
                style={{
                  ...FONTS.Request,
                  color: COLORS.white,
                  background: BACKGROUND.bg_purple,
                }}
              >
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Popup */}
      {showSuccessPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-[95%] max-w-md rounded-xl bg-white shadow-lg overflow-hidden">
            {/* Header */}
            <div
              className="flex items-center justify-between  px-4 py-3"
              style={{
                background: BACKGROUND.bg_success,
              }}
            >
              <div className="flex items-center gap-2">
                <div
                  className="flex h-6 w-6 items-center justify-center rounded-full "
                  style={{
                    background: BACKGROUND.bg_green,
                  }}
                >
                  <img src={whitetick} alt="success" className="w-3 h-3" />
                </div>

                <p
                  style={{
                    ...FONTS.page_heading,
                    color: COLORS.black1,
                  }}
                >
                  Success!
                </p>
              </div>

              <button
                onClick={() => setShowSuccessPopup(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <img src={close} alt="close" className="w-4 h-4" />
              </button>
            </div>

            {/* Message */}
            <div className="px-4 py-5">
              <div
                className="rounded-lg border border-[#00C950]   box-shadow: 0px 0px 4px 0px #00C950 inset;
  p-3 "
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.green,
                  background: BACKGROUND.bg_lightgreen,
                }}
              >
                Book request submitted successfully! You will be notified when
                <span className="font-semibold"> "{requestedBook}"</span> is
                ready for pickup.
              </div>
            </div>

            {/* Button */}
            <div className="px-4 pb-4">
              <button
                onClick={() => setShowSuccessPopup(false)}
                className="w-full rounded-lg  py-2  font-medium hover:bg-green-700"
                style={{
                  background: BACKGROUND.bg_green,
                  color: COLORS.white,
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
