import { useState } from "react";
import book1 from "../assets/book1.png";
import book2 from "../assets/book2.png";
import bookcard from "../assets/bookcard.png";
import review from "../assets/review.png";
import warningicon from "../assets/warningicon.png";
import send from "../assets/send.png";
import request from "../assets/request.png";
import profile from "../assets/profile.png";
import close from "../assets/close.png";
import alerticon2 from "../assets/alerticon2.png";
import success from "../assets/success.png";
import whitestar from "../assets/whitestar.png";

import booksIcon from "../assets/bookcard.png";
import pendingIcon from "../assets/clockcard.png";
import reserveIcon from "../assets/calendorcard.png";
import overdueIcon from "../assets/notcard.png";
import fineIcon from "../assets/dollrcard.png";

import { FONTS, COLORS, BACKGROUND } from "../UiConstants";

type Book = {
  title: string;
  locationTag: string;
  locationColor: string;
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
    title: "Design Patterns",
    locationTag: "Home",
    locationColor: "bg-blue-100 text-blue-600",
  },
  {
    title: "JavaScript: The Good Parts",
    locationTag: "Home",
    locationColor: "bg-blue-100 text-blue-600",
  },
  {
    title: "Design Patterns",
    locationTag: "In-Library",
    locationColor: "bg-purple-100 text-purple-600",
  },
];

const Books: Book[] = [
  {
    title: "You Don't Know JS",
    locationTag: "Home",
    locationColor: "bg-blue-100 text-blue-600",
  },
  {
    title: "You Don't Know JS",
    locationTag: "Home",
    locationColor: "bg-blue-100 text-blue-600",
  },
  {
    title: "You Don't Know JS",
    locationTag: "In-Library",
    locationColor: "bg-purple-100 text-purple-600",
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

export default function MyBooks() {
  const [showRenewPopup, setShowRenewPopup] = useState(false);
  const [showRenewSuccess, setShowRenewSuccess] = useState(false);
  const [showBookDetails, setShowBookDetails] = useState(false);
  const [showReviewPopup, setShowReviewPopup] = useState(false);
  const [showOverdueDetails, setShowOverdueDetails] = useState(false);

  const [rating, setRating] = useState(0);

  return (
    <div
      className="min-h-screen bg-white box-shadow: 0px 0px 4px 0px #00000040 inset;
 p-3 sm:p-4 space-y-4 sm:space-y-5"
    >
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

      {/*  HEADER */}
      <div className="flex items-center gap-3 px-1">
        <img src={book1} alt="icon" className="w-6 h-6" />
        <h1
          className="text-xl font-semibold "
          style={{
            ...FONTS.page_heading,
            color: COLORS.black1,
          }}
        >
          My Books
        </h1>
      </div>

      {books.map((book, index) => (
        <div
          key={`active-${index}`}
          className=" rounded-xl p-4 sm:p-5 shadow-sm box-shadow: 0px 0px 4px 0px #00000040 inset;
 space-y-4"
          style={{
            background: BACKGROUND.bg_litegray,
          }}
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <h2
                  className="text-base sm:text-lg "
                  style={{
                    ...FONTS.section_head,
                    color: COLORS.black1,
                  }}
                >
                  {book.title}
                </h2>
                <span
                  className={`px-2.5 py-1 text-xs  rounded-full   shadow-[inset_0px_0px_7px_0px_#4F39F640]
 font-medium whitespace-nowrap ml-6  ${book.locationColor}`}
                  style={{
                    ...FONTS.overdue_sub4,
                    color: COLORS.locationtaghome,
                    background: BACKGROUND.bg_home,
                  }}
                >
                  {book.locationTag}
                </span>
                <span
                  className="px-2.5 py-1 text-xs rounded-full   whitespace-nowrap ml-3"
                  style={{
                    ...FONTS.overdue_sub4,
                    color: COLORS.locationtagactive,
                    background: BACKGROUND.bg_active,
                  }}
                >
                  Active
                </span>
                <span
                  className="px-2.5 py-1   rounded-full     shadow-[inset_0px_0px_7px_0px_#00000040]
 whitespace-nowrap  ml-3"
                  style={{
                    ...FONTS.overdue_sub4,
                    color: COLORS.locationtagdays,
                    background: BACKGROUND.bg_days,
                  }}
                >
                  7 Days Left
                </span>
              </div>
              <p
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.information_subhead,
                }}
              >
                by Gang of Four
              </p>
            </div>

            <div className="flex gap-2 sm:gap-3 self-start md:self-start w-full md:w-auto">
              <button
                onClick={() => setShowRenewPopup(true)}
                className="flex-1 md:flex-none  hover:bg-blue-700  px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.white,
                  background: BACKGROUND.bg_blue,
                }}
              >
                Renew
              </button>
              <button
                onClick={() => setShowBookDetails(true)}
                className="flex-1 md:flex-none shadow-[inset_0_0_7px_#00000059]
            hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                View Details
              </button>
            </div>
          </div>

          {/*  BOOK DETAILS MODAL  */}
          {showBookDetails && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 px-3 sm:px-0">
              <div className="w-full max-w-xl bg-white rounded-xl shadow-lg overflow-hidden mx-auto">
                <div className="flex items-center justify-between bg-gray-100 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8  rounded-full flex items-center justify-center"
                      style={{
                        background: BACKGROUND.bg_blue,
                      }}
                    >
                      <img src={bookcard} className="w-4 h-4" alt="" />
                    </div>
                    <h2 className="text-lg font-semibold">Book Details</h2>
                  </div>
                  <button
                    onClick={() => setShowBookDetails(false)}
                    className="p-1 hover:bg-gray-200 rounded-full"
                  >
                    <img src={close} className="w-4 h-4" alt="close" />
                  </button>
                </div>

                <div className="p-6 space-y-5">
                  <div>
                    <h3 className="text-xl font-semibold">Design Patterns</h3>
                    <p className="text-sm text-gray-500">by Gang of Four</p>
                  </div>
                  <div className="grid grid-cols-2 gap-y-5 gap-x-6 sm:gap-x-10 text-sm">
                    <div className="space-y-3">
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray,
                        }}
                      >
                        Issue ID
                      </p>
                      <p
                        style={{
                          ...FONTS.Filter,
                          color: COLORS.black1,
                        }}
                      >
                        ISS-089
                      </p>
                    </div>
                    <div className="space-y-3">
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray,
                        }}
                      >
                        Issue Date
                      </p>
                      <p
                        style={{
                          ...FONTS.Filter,
                          color: COLORS.black1,
                        }}
                      >
                        2024-01-15
                      </p>
                    </div>
                    <div className="space-y-3">
                      <p
                        style={{
                          ...FONTS.section_column1,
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
                        978-0201633610
                      </p>
                    </div>
                    <div className="space-y-3">
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray,
                        }}
                      >
                        Days Remaining
                      </p>
                      <p
                        style={{
                          ...FONTS.Filter,
                          color: COLORS.green,
                        }}
                      >
                        7 days
                      </p>
                    </div>
                    <div className="space-y-3">
                      <p
                        style={{
                          ...FONTS.section_column1,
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
                        A-12
                      </p>
                    </div>
                    <div className="space-y-3">
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray,
                        }}
                      >
                        Issue Type
                      </p>
                      <span
                        className="px-3 py-1  rounded-full "
                        style={{
                          ...FONTS.overdue_sub4,
                          color: COLORS.blue,
                          background: BACKGROUND.bg_home,
                        }}
                      >
                        Home
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 p-8 pt-0">
                  <button
                    onClick={() => setShowBookDetails(false)}
                    className="w-1/2 border border-gray-300 hover:bg-gray-50 rounded-lg     py-2 text-sm font-medium"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      setShowBookDetails(false);
                      setShowRenewPopup(true);
                    }}
                    className="w-1/2  text-white rounded-lg py-2 "
                    style={{
                      ...FONTS.Request,
                      background: BACKGROUND.bg_blue,
                    }}
                  >
                    Renew Book
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-2 gap-x-4 sm:gap-x-8 md:gap-x-12 mt-2 text-sm">
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Issue ID
              </p>

              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.black1,
                }}
              >
                ISS-087
              </p>
            </div>

            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Issue Date
              </p>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.black1,
                }}
              >
                2024-01-12
              </p>
            </div>
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Due Date
              </p>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.black1,
                }}
              >
                2024-02-02
              </p>
            </div>
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Rack Location
              </p>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.black1,
                }}
              >
                B-07
              </p>
            </div>
          </div>

          {/*  WRITE REVIEW BUTTON */}
          <div className="flex justify-end mt-2">
            <button
              onClick={() => setShowReviewPopup(true)}
              className="inline-flex items-center gap-2  hover:opacity-90 text-white px-5 py-2 rounded-lg text-sm font-medium transition-opacity"
              style={{
                ...FONTS.section_column3,
                color: COLORS.white,
                background: BACKGROUND.bg_write_review_btn,
              }}
            >
              <img src={review} alt="review" className="w-4 h-4" />
              Write Review
            </button>
          </div>
        </div>
      ))}

      {/* OVERDUE */}
      <div className="space-y-5">
        {Books.map((book, index) => (
          <div
            key={`overdue-${index}`}
            className=" box-shadow: 0px 0px 4px 0px #00000040 inset;
rounded-xl p-4 sm:p-5 space-y-4"
            style={{
              background: BACKGROUND.bg_litegray,
            }}
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h2
                    className="text-base sm:text-lg "
                    style={{
                      ...FONTS.section_head,
                      color: COLORS.black1,
                    }}
                  >
                    {book.title}
                  </h2>
                  <span
                    className={`px-2.5 py-1  rounded-full  box-shadow: 0px 0px 7px 0px #4F39F640 inset
 ${book.locationColor}`}
                    style={{
                      ...FONTS.overdue_sub4,
                      color: COLORS.locationtaghome,
                      background: BACKGROUND.bg_home,
                    }}
                  >
                    {book.locationTag}
                  </span>
                  <span
                    className="px-2.5 py-1 text-xs rounded-full  whitespace-nowrap box-shadow: 0px 0px 7px 0px #4F39F640 inset"
                    style={{
                      ...FONTS.overdue_sub4,
                      color: COLORS.red,
                      background: BACKGROUND.bg_overdue,
                    }}
                  >
                    Overdue
                  </span>
                  <span
                    className="px-2.5 py-1 text-xs rounded-full  whitespace-nowrap  box-shadow: 0px 0px 7px 0px #4F39F640 inset"
                    style={{
                      ...FONTS.overdue_sub4,
                      color: COLORS.red,
                      background: BACKGROUND.bg_overdue,
                    }}
                  >
                    11 days overdue
                  </span>
                  <span
                    className="px-2.5 py-1 text-xs rounded-full  whitespace-nowrap  box-shadow: 0px 0px 7px 0px #4F39F640 inset"
                    style={{
                      ...FONTS.overdue_sub5,
                      color: COLORS.red,
                      background: BACKGROUND.bg_overdue,
                    }}
                  >
                    Fine: ₹55
                  </span>
                </div>
                <p
                  className="text-sm text-gray-500"
                  style={{
                    ...FONTS.section_column2,
                    color: COLORS.sub_head,
                  }}
                >
                  by Gang of Four
                </p>
              </div>

              <div className="flex gap-2 sm:gap-3 w-full md:w-auto">
                <button
                  onClick={() => setShowOverdueDetails(true)}
                  className="flex-1 md:flex-none  hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  style={{
                    background: BACKGROUND.bg_red,
                  }}
                >
                  Pay Fine ₹55
                </button>
                <button className="flex-1 md:flex-none shadow-[inset_0_0_7px_#00000059] hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  View Details
                </button>
              </div>
            </div>

            {/*  OVERDUE DETAILS MODAL  */}
            {showOverdueDetails && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-3 sm:px-0">
                <div className="w-full max-w-xl bg-white rounded-xl shadow-lg overflow-hidden mx-auto">
                  <div
                    className="flex items-center justify-between  px-5 py-4"
                    style={{
                      background: BACKGROUND.bg_renew1,
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center">
                        <img src={book2} className="w-7 h-7" alt="book" />
                      </div>
                      <h2
                        style={{
                          ...FONTS.page_heading,
                          color: COLORS.black1,
                        }}
                      >
                        Book Details
                      </h2>
                    </div>
                    <button
                      onClick={() => setShowOverdueDetails(false)}
                      className="p-1 hover:bg-gray-200 rounded-full"
                    >
                      <img src={close} className="w-4 h-4" alt="close" />
                    </button>
                  </div>

                  <div className="p-6 space-y-5">
                    <div>
                      <h1
                        className="text-lg font-semibold mb-1"
                        style={{
                          ...FONTS.page_subheading,
                          color: COLORS.black1,
                        }}
                      >
                        You Don't Know JS
                      </h1>
                      <p
                        className="font-medium text-gray-400 text-sm "
                        style={{
                          ...FONTS.sub_head,
                          color: COLORS.sub_head,
                        }}
                      >
                        By Kyle Simpson
                      </p>
                    </div>

                    <div
                      className="flex gap-3 border border-red-300 rounded-lg p-4"
                      style={{
                        background: BACKGROUND.bg_litepink1,
                      }}
                    >
                      <img src={warningicon} className="w-5 h-5 mt-1" alt="!" />
                      <div>
                        <p
                          className="font-semibold"
                          style={{
                            ...FONTS.overdue_sub3,
                            color: COLORS.alertoverdue_popup,
                          }}
                        >
                          This book is overdue!
                        </p>
                        <p
                          style={{
                            ...FONTS.overdue_sub3,
                            color: COLORS.alertoverduesub_popup,
                          }}
                        >
                          Overdue by 11 days. Current fine: ₹55 (₹5 per day)
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-y-5 gap-x-6 sm:gap-x-10 text-sm ">
                      <div className="space-y-3">
                        <p
                          style={{
                            ...FONTS.section_column1,
                            color: COLORS.gray,
                          }}
                        >
                          Issue ID
                        </p>
                        <p
                          style={{
                            ...FONTS.section_column1,
                            color: COLORS.gray,
                          }}
                        >
                          ISS-082
                        </p>
                      </div>
                      <div className="space-y-3">
                        <p
                          style={{
                            ...FONTS.section_column1,
                            color: COLORS.gray,
                          }}
                        >
                          Issue Date
                        </p>
                        <p
                          style={{
                            ...FONTS.overdue_sub3,
                            color: COLORS.black1,
                          }}
                        >
                          2023-12-28
                        </p>
                      </div>
                      <div className="space-y-3">
                        <p
                          style={{
                            ...FONTS.section_column1,
                            color: COLORS.gray,
                          }}
                        >
                          ISBN
                        </p>
                        <p
                          style={{
                            ...FONTS.overdue_sub3,
                            color: COLORS.black1,
                          }}
                        >
                          978-1491904244
                        </p>
                      </div>
                      <div className="space-y-3">
                        <p
                          style={{
                            ...FONTS.section_column1,
                            color: COLORS.gray,
                          }}
                        >
                          Due Date
                        </p>
                        <p
                          style={{
                            ...FONTS.overdue_sub3,
                            color: COLORS.red,
                          }}
                        >
                          2024-01-18
                        </p>
                      </div>
                      <div className="space-y-3">
                        <p
                          style={{
                            ...FONTS.section_column1,
                            color: COLORS.gray,
                          }}
                        >
                          Category
                        </p>
                        <p
                          style={{
                            ...FONTS.overdue_sub3,
                            color: COLORS.black1,
                          }}
                        >
                          Programming
                        </p>
                      </div>
                      <div className="space-y-3">
                        <p
                          style={{
                            ...FONTS.section_column1,
                            color: COLORS.gray,
                          }}
                        >
                          Overdue By
                        </p>
                        <p
                          style={{
                            ...FONTS.overdue_sub3,
                            color: COLORS.red,
                          }}
                        >
                          11 days
                        </p>
                      </div>
                      <div className="space-y-3">
                        <p
                          style={{
                            ...FONTS.section_column1,
                            color: COLORS.gray,
                          }}
                        >
                          Rack Location
                        </p>
                        <p
                          className="font-medium"
                          style={{
                            ...FONTS.overdue_sub3,
                            color: COLORS.black1,
                          }}
                        >
                          A-12
                        </p>
                      </div>
                      <div className="space-y-3">
                        <p
                          style={{
                            ...FONTS.section_column1,
                            color: COLORS.gray,
                          }}
                        >
                          Issue Type
                        </p>
                        <span
                          className="px-3 py-1  rounded-full  "
                          style={{
                            ...FONTS.overdue_sub4,
                            color: COLORS.locationtaghome,
                            background: BACKGROUND.bg_home,
                          }}
                        >
                          Home
                        </span>
                      </div>
                      <div className="space-y-3">
                        <p
                          style={{
                            ...FONTS.section_column1,
                            color: COLORS.gray,
                          }}
                        >
                          Fine Amount
                        </p>
                        <p
                          style={{
                            ...FONTS.Filter1,
                            color: COLORS.red,
                          }}
                        >
                          ₹55
                        </p>
                      </div>
                      <div className="space-y-3">
                        <p
                          style={{
                            ...FONTS.section_column1,
                            color: COLORS.gray,
                          }}
                        >
                          Status
                        </p>
                        <span
                          className="px-3 py-1 text-xs rounded-full bg-red-100 text-red-700"
                          style={{
                            ...FONTS.overdue_sub4,
                            color: COLORS.red,
                            background: BACKGROUND.bg_litepink1,
                          }}
                        >
                          Overdue
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 p-6 pt-0">
                    <button
                      onClick={() => setShowOverdueDetails(false)}
                      className="w-1/2 border border-[#99A1AF] hover:bg-gray-50 rounded-lg py-2 "
                      style={{
                        ...FONTS.close,
                        color: COLORS.close,
                      }}
                    >
                      Close
                    </button>
                    <button
                      className="w-1/2  hover:bg-red-700 rounded-lg py-2 text-sm font-medium"
                      style={{
                        ...FONTS.requestbutton,
                        color: COLORS.white,
                        background: BACKGROUND.bg_red,
                      }}
                    >
                      Pay Fine ₹55
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* overdue alert box */}
            <div
              className="flex items-start gap-5  border-2 border-red-300 rounded-lg p-3 "
              style={{
                background: BACKGROUND.bg_litepink,
              }}
            >
              <img src={warningicon} alt="alert" className="w-5 h-5 mt-0.5" />
              <div
                style={{
                  ...FONTS.section_column2,
                }}
              >
                <p
                  className="space-y-3"
                  style={{
                    ...FONTS.section_column2,
                    color: COLORS.alertoverdue_popup,
                  }}
                >
                  Book Overdue!
                </p>
                <p
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.dark_red,
                  }}
                >
                  {" "}
                  Please return immediately. Fine: ₹55 (₹5/day × 11 days)
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 ">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-2 gap-x-6 text-sm mt-4">
                <div className="space-y-3">
                  <p
                    style={{
                      ...FONTS.section_column1,
                      color: COLORS.gray,
                    }}
                  >
                    Issue ID
                  </p>
                  <p
                    className="font-medium text-gray-800"
                    style={{
                      ...FONTS.section_column2,
                      color: COLORS.black1,
                    }}
                  >
                    ISS-087
                  </p>
                </div>
                <div className="space-y-3">
                  <p
                    style={{
                      ...FONTS.section_column1,
                      color: COLORS.gray,
                    }}
                  >
                    Issue Date
                  </p>
                  <p
                    style={{
                      ...FONTS.section_column2,
                      color: COLORS.black1,
                    }}
                  >
                    2024-01-12
                  </p>
                </div>
                <div className="space-y-3">
                  <p
                    style={{
                      ...FONTS.section_column1,
                      color: COLORS.gray,
                    }}
                  >
                    Due Date
                  </p>
                  <p
                    style={{
                      ...FONTS.section_column2,
                      color: COLORS.red,
                    }}
                  >
                    2024-02-02
                  </p>
                </div>
                <div className="space-y-3  space-x-15 ">
                  <p
                    style={{
                      ...FONTS.section_column1,
                      color: COLORS.gray,
                    }}
                  >
                    Rack Location
                  </p>
                  <p
                    style={{
                      ...FONTS.section_column2,
                      color: COLORS.black1,
                    }}
                  >
                    B-07
                  </p>
                </div>
              </div>

              <button
                className="inline-flex items-center gap-2  hover:opacity-90  px-5 py-2 rounded-lg text-sm font-medium self-start sm:self-center transition-opacity"
                style={{
                  ...FONTS.section_column3,
                  color: COLORS.white,
                  background: BACKGROUND.bg_write_review_btn,
                }}
              >
                <img src={review} alt="review" className="w-4 h-4" />
                Write Review
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* STATS CARDS  */}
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

      {/*  WRITE REVIEW MODAL */}
      {showReviewPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-3 sm:px-0">
          <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg max-h-[90vh] flex flex-col mx-auto">
            <div
              className="flex items-center justify-between  px-5 py-4"
              style={{
                background: BACKGROUND.bg_renew,
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8  rounded-full flex items-center justify-center"
                  style={{
                    background: BACKGROUND.bg_purple,
                  }}
                >
                  <img src={review} className="w-4 h-4" alt="review" />
                </div>
                <div>
                  <h2
                    className="text-lg font-semibold"
                    style={{
                      ...FONTS.page_heading,
                      color: COLORS.black1,
                    }}
                  >
                    Write a Review
                  </h2>
                  <p
                    style={{
                      ...FONTS.section_subhead1,
                      color: COLORS.black1,
                    }}
                  >
                    Share your thoughts about this book
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowReviewPopup(false)}
                className="p-1 hover:bg-gray-200 rounded-full"
              >
                <img src={close} className="w-4 h-4" alt="close" />
              </button>
            </div>

            <div className="p-6 space-y-5 overflow-y-auto">
              <div
                className="flex items-center gap-3 shadow-[0_0_4px_0_rgba(0,0,0,0.25)] rounded-lg p-4 bg-blue-50"
                style={{
                  background: BACKGROUND.bg_lightblue2,
                }}
              >
                <img src={book2} className="w-7 h-7 mb-8" alt="book" />
                <div>
                  <p
                    className="font-semibold"
                    style={{
                      ...FONTS.sub_head,
                      color: COLORS.black1,
                    }}
                  >
                    Design Patterns
                  </p>
                  <p className="text-xs text-gray-500">Gang of Four</p>
                  <p className="text-xs text-gray-400">
                    Issue Date: 2024-01-15
                  </p>
                </div>
              </div>

              <div>
                <p
                  className=" mb-2"
                  style={{
                    ...FONTS.section_column3,
                    color: COLORS.black2,
                  }}
                >
                  Your Rating
                </p>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <img
                      key={star}
                      src={star <= rating ? success : whitestar}
                      onClick={() => setRating(star)}
                      className="w-6 h-6 cursor-pointer"
                      alt="star"
                    />
                  ))}
                </div>
                <p
                  className=" mt-1"
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray,
                  }}
                >
                  Click stars to rate (1-5 stars)
                </p>
              </div>

              <div>
                <p
                  className=" mb-2"
                  style={{
                    ...FONTS.section_column3,
                    color: COLORS.black2,
                  }}
                >
                  Review Title *
                </p>
                <input
                  type="text"
                  placeholder="Sum up your experience in a few words..."
                  className="w-full shadow-[0_0_4px_0_rgba(0,0,0,0.25)] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <p
                  className=" mb-2"
                  style={{
                    ...FONTS.section_column3,
                    color: COLORS.black2,
                  }}
                >
                  Your Review *
                </p>
                <textarea
                  rows={4}
                  placeholder="What did you think about this book? Share your honest opinion to help other readers..."
                  className="w-full shadow-[0_0_4px_0_rgba(0,0,0,0.25)] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <p
                  className="text-xs text-gray-400 mt-1"
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray,
                  }}
                >
                  Minimum 50 characters (Current: 0)
                </p>
              </div>

              <div className="flex items-start gap-2">
                <input type="checkbox" className="mt-1" />
                <div>
                  <p
                    className="text-sm font-medium"
                    style={{
                      ...FONTS.Request,
                      color: COLORS.black,
                    }}
                  >
                    I would recommend this book to others
                  </p>
                  <p
                    className="text-xs text-gray-400"
                    style={{
                      ...FONTS.overdue_sub6,
                      color: COLORS.gray4,
                    }}
                  >
                    Check this if you think others would enjoy reading this book
                  </p>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-300 rounded-lg p-4 text-sm text-purple-700">
                <p
                  className="font-semibold mb-1"
                  style={{
                    ...FONTS.section_column2,
                    color: COLORS.text_blue2,
                  }}
                >
                  Review Guidelines
                </p>
                <ul
                  className="list-disc pl-5 space-y-1 text-xs"
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.sf_blue,
                  }}
                >
                  <li>Be respectful and constructive in your feedback</li>
                  <li>Avoid spoilers or reveal major plot points</li>
                  <li>Focus on your reading experience and opinions</li>
                </ul>
              </div>
            </div>

            <div className="flex gap-4 p-6 pt-0">
              <button
                onClick={() => setShowReviewPopup(false)}
                className="w-1/2 border border-[#99A1AF] hover:bg-gray-50 rounded-lg py-2 "
                style={{
                  ...FONTS.section_column2,
                }}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowReviewPopup(false);
                  setShowRenewSuccess(true);
                }}
                className="w-1/2  hover:bg-blue-700  rounded-lg py-2 flex items-center justify-center gap-2  transition-colors"
                style={{
                  ...FONTS.Request,
                  color: COLORS.white,
                  background: BACKGROUND.bg_purple,
                }}
              >
                <img src={send} alt="renew" className="w-4 h-4" />
                submit Renewal
              </button>
            </div>
          </div>
        </div>
      )}

      {showRenewSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-3 sm:px-0">
          <div className="w-full max-w-lg bg-white rounded-xl shadow-lg overflow-hidden mx-auto">
            {/* header */}
            <div
              className="flex items-center justify-between  px-5 py-4"
              style={{
                background: BACKGROUND.bg_success,
              }}
            >
              <div className="flex items-center gap-3">
                <img src={success} alt="success" className="w-6 h-6" />
                <h2
                  className=""
                  style={{
                    ...FONTS.page_heading,
                    color: COLORS.black1,
                  }}
                >
                  Success!
                </h2>
              </div>
              <button
                onClick={() => setShowRenewSuccess(false)}
                className="p-1 hover:bg-green-200 rounded-full"
              >
                <img src={close} alt="close" className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5">
              <div
                className="flex items-start gap-3  border-[#00C950]  rounded-lg p-4 text-sm "
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.green,
                  background: BACKGROUND.bg_lightgreen,
                }}
              >
                <img src={success} alt="success" className="w-5 h-5 mt-1" />
                <p>
                  Book <span className="font-semibold">"Design Patterns"</span>{" "}
                  has been renewed successfully! New due date: 2024-02-19
                </p>
              </div>
            </div>

            <div className="p-5 pt-0">
              <button
                onClick={() => setShowRenewSuccess(false)}
                className="w-full  hover:bg-green-700  py-2.5 rounded-lg text-sm font-medium transition-colors"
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

      {/*  RENEW POPUP MODAL  */}
      {showRenewPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-3 sm:px-0">
          <div
            className="w-full max-w-xl  rounded-xl shadow-lg overflow-hidden mx-auto"
            style={{
              background: BACKGROUND.bg_white,
            }}
          >
            <div
              className="flex items-center justify-between  px-5 py-4"
              style={{
                background: BACKGROUND.bg_renew,
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8  rounded-full flex items-center justify-center"
                  style={{
                    background: BACKGROUND.bg_blue,
                  }}
                >
                  <img src={bookcard} alt="book" className="w-4 h-4" />
                </div>
                <h2 className="text-lg font-semibold text-gray-800">
                  Renew Book
                </h2>
              </div>
              <button
                onClick={() => setShowRenewPopup(false)}
                className="p-1 hover:bg-gray-200 rounded-full"
              >
                <img src={close} alt="close" className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div
                className="flex gap-3 border border-[#E3CF07] shadow-[inset_0px_0px_4px_0px_#E3CF07] rounded-lg p-4"
                style={{
                  background: BACKGROUND.bg_lightyellow,
                }}
              >
                <img src={alerticon2} alt="info" className="w-5 h-5 mt-1" />
                <div
                  style={{
                    color: COLORS.light_yellow,
                  }}
                >
                  <p
                    className="font-semibold"
                    style={{
                      ...FONTS.section_column2,
                    }}
                  >
                    Renewal Information
                  </p>
                  <p
                    className="font-semibold"
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.light_yellow1,
                    }}
                  >
                    Renewing will extend your due date by 14 days. You can renew
                    up to 2 times per book.
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div
                  className="flex justify-between   border-b border-[#ACACB280]
 px-4 py-2.5"
                >
                  <span
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.information_subhead,
                    }}
                  >
                    Book Title:
                  </span>
                  <span
                    className="font-medium text-gray-800"
                    style={{
                      ...FONTS.section_column3,
                      color: COLORS.black1,
                    }}
                  >
                    Design Patterns
                  </span>
                </div>
                <div className="flex justify-between  border-b border-[#ACACB280] px-4 py-2.5">
                  <span
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.information_subhead,
                    }}
                  >
                    Author:
                  </span>
                  <span
                    className="text-gray-800"
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.black1,
                    }}
                  >
                    Gang of Four
                  </span>
                </div>
                <div className="flex justify-between  border-b border-[#ACACB280] px-4 py-2.5">
                  <span
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.information_subhead,
                    }}
                  >
                    Current Due Date:
                  </span>
                  <span
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.black1,
                    }}
                  >
                    2024-02-05
                  </span>
                </div>
                <div className="flex justify-between  border-b border-[#ACACB280] px-4 py-2.5">
                  <span
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.information_subhead,
                    }}
                  >
                    New Due Date:
                  </span>
                  <span
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.green,
                    }}
                  >
                    2024-02-19
                  </span>
                </div>
                <div className="flex justify-between items-center border-b border-[#ACACB280] px-4 py-2.5">
                  <span
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.information_subhead,
                    }}
                  >
                    Issue Type:
                  </span>
                  <span
                    className="px-3 py-1  rounded-full "
                    style={{
                      ...FONTS.Request,
                      color: COLORS.locationtaghome,
                      background: BACKGROUND.bg_home,
                    }}
                  >
                    Home
                  </span>
                </div>
              </div>
            </div>

            <div className="flex gap-4 p-5 pt-0">
              <button
                onClick={() => setShowRenewPopup(false)}
                className="w-1/2 border border-[#99A1AF] hover:bg-gray-50 rounded-lg py-2.5 text-sm font-medium  transition-colors"
                style={{
                  ...FONTS.section_column2,
                }}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowRenewPopup(false);
                  setShowRenewSuccess(true);
                }}
                className="w-1/2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2.5 text-sm font-medium transition-colors"
                style={{
                  ...FONTS.Request,
                  background: BACKGROUND.bg_blue,
                }}
              >
                Confirm Renewal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
