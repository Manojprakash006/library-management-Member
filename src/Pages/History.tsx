import { useState } from "react";

import historygreen from "../assets/historygreen.png";
import star from "../assets/star.png";
import review from "../assets/review.png";
import tick from "../assets/tick.png";
import review1 from "../assets/review1.png";
import eye from "../assets/eye.png";
import edit from "../assets/edit.png";
import send from "../assets/send.png";
import request from "../assets/request.png";
import profile from "../assets/profile.png";
import alerticon1 from "../assets/alerticon1.png";
import { FONTS, COLORS, BACKGROUND } from "../UiConstants";
import close from "../assets/close.png";

import booksIcon from "../assets/bookcard.png";
import pendingIcon from "../assets/clockcard.png";
import reserveIcon from "../assets/calendorcard.png";
import overdueIcon from "../assets/notcard.png";
import fineIcon from "../assets/dollrcard.png";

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

export default function ReadingHistory() {
  const [showPopup, setShowPopup] = useState(false);
  const [showRequestPopup, setShowRequestPopup] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [showReviewPopup, setShowReviewPopup] = useState(false);
  const [showEditPopup, setShowEditPopup] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <div className="w-full  mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-6 sm:space-y-8">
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
        <div
          className="  rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 flex items-center gap-2"
          style={{
            background: BACKGROUND.bg_lightgreen2,
          }}
        >
          <img src={historygreen} className="w-4 h-4" alt="history" />
          <h2
            className="font-semibold text-gray-800 text-xs sm:text-sm"
            style={{
              ...FONTS.sub_head,
              color: COLORS.black1,
            }}
          >
            Reading History (3 books)
          </h2>
        </div>
        {/* Book Cards */}
        {[1, 2, 3].map((_, index) => (
          <div
            key={index}
            className="bg-[#F9FAFB] rounded-xl shadow-md p-4 sm:p-6 w-full"
          >
            <div className="flex flex-col lg:flex-row lg:justify-between gap-4 lg:gap-6">
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <h3
                    className=" text-sm sm:text-base"
                    style={{
                      ...FONTS.overdue_sub7,
                      color: COLORS.black1,
                    }}
                  >
                    {index === 0
                      ? "The Pragmatic Programmer"
                      : index === 1
                        ? "Code Complete"
                        : "Working Effectively with Legacy Code"}
                  </h3>
                  <span
                    className="px-2 py-0.5 text-xs  rounded-full whitespace-nowrap"
                    style={{
                      ...FONTS.histort_home,
                      color: COLORS.locationtaghome,
                      background: BACKGROUND.bg_home_history,
                    }}
                  >
                    Home
                  </span>
                  <div className="flex gap-1">
                    {[...Array(4)].map((_, i) => (
                      <img
                        key={i}
                        src={star}
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                        alt="star"
                      />
                    ))}
                  </div>
                  <span
                    className="px-2 py-0.5  rounded-full flex items-center gap-1"
                    style={{
                      ...FONTS.histort_home,
                      color: COLORS.green2,
                      background: BACKGROUND.bg_active,
                    }}
                  >
                    <img src={tick} className="w-3 h-3" alt="tick" />
                    Reviewed
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-gray-500">
                  by Author Name
                </p>

                {/* Book Details Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-6 lg:gap-10 text-xs  mt-2">
                  <div>
                    <p
                      style={{
                        ...FONTS.cardsub_heading,
                        color: COLORS.gray,
                      }}
                    >
                      History ID
                    </p>
                    <p
                      className=" sm:text-sm text-gray-800 mt-1 font-medium"
                      style={{
                        ...FONTS.overdue_sub3,
                        color: COLORS.black1,
                      }}
                    >
                      HIST-089
                    </p>
                  </div>
                  <div>
                    <p
                      style={{
                        ...FONTS.cardsub_heading,
                        color: COLORS.gray,
                      }}
                    >
                      Borrowed
                    </p>
                    <p
                      className=" sm:text-sm  mt-1 font-medium"
                      style={{
                        ...FONTS.overdue_sub3,
                        color: COLORS.black1,
                      }}
                    >
                      2023-12-01
                    </p>
                  </div>
                  <div>
                    <p
                      style={{
                        ...FONTS.cardsub_heading,
                        color: COLORS.gray,
                      }}
                    >
                      Returned
                    </p>
                    <p
                      className=" sm:text-sm mt-1 font-medium"
                      style={{
                        ...FONTS.overdue_sub3,
                        color: COLORS.black1,
                      }}
                    >
                      2023-12-20
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-2 sm:gap-3 w-full lg:w-auto">
                <div className="flex flex-col sm:flex-row gap-2 w-full">
                  <button
                    onClick={() => setShowPopup(true)}
                    className="px-3 sm:px-4 py-2  hover:bg-gray-300  rounded-md whitespace-nowrap transition-colors w-full sm:w-auto"
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.black2,
                      background: BACKGROUND.bg_dark_gray,
                    }}
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => setShowRequestPopup(true)}
                    className="px-4 py-2  hover:bg-blue-700  rounded-md whitespace-nowrap transition-colors w-full sm:w-auto"
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.white,
                      background: BACKGROUND.bg_blue,
                    }}
                  >
                    Borrow Again
                  </button>
                </div>
                <button
                  onClick={() => setShowReviewPopup(true)}
                  className="px-4 py-2  hover:bg-green-700 rounded-md flex items-center justify-center gap-1 whitespace-nowrap transition-colors w-full sm:w-auto"
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.white,
                    background: BACKGROUND.bg_green,
                  }}
                >
                  <img src={review} className="w-3 h-3" alt="review" />
                  View My Review
                </button>
              </div>
            </div>
          </div>
        ))}
        {/*  Header */} R
        <div
          className=" p-3 sm:p-4 rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0"
          style={{
            background: BACKGROUND.bg_pink_history,
          }}
        >
          <div className="flex items-center gap-2">
            <img src={review1} className="w-4 h-4" alt="reviews" />
            <h2
              className="text-sm sm:text-base font-semibold text-gray-700"
              style={{
                ...FONTS.sub_head,
                color: COLORS.black1,
              }}
            >
              My Reviews (3)
            </h2>
          </div>
          <div
            className="text-xs  px-3 py-1.5 rounded-md"
            style={{
              ...FONTS.overdue_sub3,
              color: COLORS.black2,
              background: BACKGROUND.bg_white,
            }}
          >
            Helping others discover great books
          </div>
        </div>
        {[1, 2, 3].map((_, index) => (
          <div
            key={index}
            className=" rounded-xl border-t-[1.17px] border-t-[#E9D4FF]  p-4 sm:p-5 shadow-sm w-full"
            style={{
              ...FONTS.overdue_sub3,
              color: COLORS.black2,
              background: BACKGROUND.bg_historycard,
            }}
          >
            <h3
              className="text-sm sm:text-base font-semibold text-gray-800"
              style={{
                ...FONTS.Request,
                color: COLORS.black1,
              }}
            >
              The Pragmatic Programmer
            </h3>
            <p
              className=" sm:text-sm mb-2"
              style={{
                ...FONTS.overdue_sub3,
                color: COLORS.sub_head,
              }}
            >
              by Author
            </p>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3">
              <div className="flex gap-1">
                {[...Array(4)].map((_, i) => (
                  <img
                    key={i}
                    src={star}
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                    alt="star"
                  />
                ))}
              </div>
              <span
                style={{
                  ...FONTS.cardsub_heading,
                  color: COLORS.gray,
                }}
              >
                2023-11-29
              </span>
              <span
                className="text-xs   px-2 py-0.5 rounded-full"
                style={{
                  ...FONTS.histort_home,
                  color: COLORS.green2,
                  background: BACKGROUND.bg_active,
                }}
              >
                Published
              </span>
            </div>

            {/* Review Content */}
            <div className="bg-white border-t-[1.17px] border-t-[#E9D4FF] p-3 sm:p-4 rounded-md mb-3">
              <p
                className=" mb-1"
                style={{
                  ...FONTS.Request,
                  color: COLORS.black1,
                }}
              >
                An Absolute Must-Read Fot every Developer!
              </p>
              <p
                style={{
                  ...FONTS.historypara,
                  color: COLORS.black2,
                }}
              >
                This Book fundamentally Changed How I Approach software
                Development.The practical Advice Ans timeless Principal
                Invaluable.Every Chapter OfferAntionaut use daily in my work
              </p>
            </div>

            <div
              className="flex items-center gap-2 mb-3"
              style={{
                ...FONTS.overdue_sub3,
                color: COLORS.green1,
              }}
            >
              <img src={tick} className="w-3 h-3" alt="tick" />
              You recommended this book
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <button
                className="px-4 py-2 0 hover:bg-purple-700  rounded-md flex items-center justify-center gap-1 whitespace-nowrap transition-colors w-full sm:w-auto"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.white,
                  background: BACKGROUND.bg_purple,
                }}
              >
                <img src={eye} className="w-3 h-3" alt="view" />
                View Full Review
              </button>
              <button
                className="bg-gray-200 hover:bg-gray-300 text-gray-600 text-xs px-4 py-2 rounded-md flex items-center justify-center gap-1 whitespace-nowrap transition-colors w-full sm:w-auto"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black2,
                  background: BACKGROUND.bg_dark_gray,
                }}
              >
                <img src={edit} className="w-3 h-3" alt="edit" />
                Edit
              </button>
            </div>
          </div>
        ))}
        {/* Stats Cards */}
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
      </div>

      {/* View Details Popup */}
      {showPopup && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          {/* CARD */}
          <div className="w-full max-w-xl bg-white rounded-xl shadow-xl flex flex-col max-h-[90vh]">
            <div
              className="flex items-center justify-between px-5 py-4  shrink-0"
              style={{ background: BACKGROUND.bg_renew1 }}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 flex items-center justify-center">
                  <img src={historygreen} className="w-6 h-6" alt="book" />
                </div>

                <h2 style={{ ...FONTS.page_heading, color: COLORS.black1 }}>
                  Book Details
                </h2>
              </div>

              <button
                onClick={() => setShowPopup(false)}
                className="p-2 hover:bg-gray-200 rounded-full transition"
              >
                <img src={close} className="w-4 h-4" alt="close" />
              </button>
            </div>

            <div className="px-6 py-5 overflow-y-auto flex-1">
              <h3 style={{ ...FONTS.overdue, color: COLORS.black1 }}>
                Working Effectively with Legacy Code
              </h3>
              <p
                className=" mb-2"
                style={{ ...FONTS.overdue_sub1, color: COLORS.sub_head }}
              >
                by Michael Feathers
              </p>

              <div className="flex items-center gap-1 mb-5">
                {[...Array(4)].map((_, i) => (
                  <img key={i} src={star} className="w-4 h-4" alt="star" />
                ))}
                <span className="text-xs text-gray-500 ml-2">(4/5)</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-10 text-sm text-gray-600">
                <div>
                  <p
                    className="text-gray-400 text-xs"
                    style={{ ...FONTS.cardsub_heading, color: COLORS.gray }}
                  >
                    History ID
                  </p>
                  <p
                    className="text-gray-800 mt-1 font-medium"
                    style={{ ...FONTS.overdue_sub3_pop, color: COLORS.black1 }}
                  >
                    HIST-063
                  </p>
                </div>
                <div>
                  <p style={{ ...FONTS.cardsub_heading, color: COLORS.gray }}>
                    Borrowed Date
                  </p>
                  <p
                    className=" mt-1 "
                    style={{ ...FONTS.overdue_sub3_pop, color: COLORS.black1 }}
                  >
                    2023-10-15
                  </p>
                </div>
                <div>
                  <p style={{ ...FONTS.cardsub_heading, color: COLORS.gray }}>
                    ISBN
                  </p>
                  <p
                    className="mt-1 "
                    style={{ ...FONTS.overdue_sub3_pop, color: COLORS.black1 }}
                  >
                    978-0131177055
                  </p>
                </div>
                <div>
                  <p style={{ ...FONTS.cardsub_heading, color: COLORS.gray }}>
                    Returned Date
                  </p>
                  <p
                    className="mt-1 "
                    style={{ ...FONTS.overdue_sub3_pop, color: COLORS.black1 }}
                  >
                    2023-11-05
                  </p>
                </div>
                <div>
                  <p style={{ ...FONTS.cardsub_heading, color: COLORS.gray }}>
                    Category
                  </p>
                  <p
                    className=" mt-1 "
                    style={{ ...FONTS.overdue_sub3_pop, color: COLORS.black1 }}
                  >
                    Software Engineering
                  </p>
                </div>
                <div>
                  <p style={{ ...FONTS.cardsub_heading, color: COLORS.gray }}>
                    Reading Duration
                  </p>
                  <p
                    className=" mt-1 "
                    style={{ ...FONTS.overdue_sub3_pop, color: COLORS.black1 }}
                  >
                    21 days
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-3 px-5 py-4  bg-white shrink-0">
              <button
                onClick={() => setShowPopup(false)}
                className="flex-1  hover:bg-gray-300  py-2.5 rounded-lg transition"
                style={{
                  ...FONTS.overdue_sub3_pop,
                  background: BACKGROUND.bg_dark_gray,
                }}
              >
                Close
              </button>

              <button
                className="flex-1  hover:bg-blue-700 text-white py-2.5 rounded-lg transition"
                style={{
                  ...FONTS.overdue_sub3_pop,
                  background: BACKGROUND.bg_blue,
                }}
              >
                Borrow Again
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Request Book Popup */}
      {showRequestPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-175 rounded-xl shadow-xl overflow-hidden mx-4">
            <div
              className=" px-5 sm:px-6 py-4 flex justify-between items-center"
              style={{
                background: BACKGROUND.bg_his_pop1,
              }}
            >
              <div className="flex  items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#9810FA] flex items-center justify-center">
                  <img
                    src={send}
                    className="w-5 h-5 sm:w-6 sm:h-6"
                    alt="send"
                  />
                </div>

                <h2
                  className=" font-semibold text-base sm:text-lg"
                  style={{
                    ...FONTS.sub_head,
                    color: COLORS.black1,
                  }}
                >
                  Request Book
                </h2>
              </div>
              <button
                onClick={() => setShowRequestPopup(false)}
                className="text-white hover:text-gray-200 text-xl"
              >
                ✕
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-5 sm:space-y-6">
              <div
                className=" border-t-[1.17px] border-t-[#BEDBFF] rounded-lg p-3 sm:p-4"
                style={{
                  background: BACKGROUND.bg_lightblue3,
                }}
              >
                <div className="flex items-start gap-3">
                  <img
                    src={alerticon1}
                    className="w-5 h-5 mt-0.5 shrink-0"
                    alt="alert"
                  />
                  <div>
                    <p
                      style={{
                        ...FONTS.overdue_sub3,
                        color: COLORS.blue_text,
                      }}
                    >
                      Request Information
                    </p>
                    <p
                      className=" sm:text-sm  mt-1"
                      style={{
                        ...FONTS.overdue_sub3,
                        color: COLORS.text_blue1,
                      }}
                    >
                      Your request will be reviewed by the library staff. You'll
                      be notified via email once approved.
                    </p>
                  </div>
                </div>
              </div>

              {/* Book Details */}
              <div className="space-y-3 sm:space-y-4 text-sm">
                <div className="flex flex-col sm:flex-row justify-between border-b-[1.17px] border-b-[#F3F4F6] pb-2 gap-1">
                  <span
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.black2,
                    }}
                  >
                    Book Title:
                  </span>
                  <span
                    className="font-medium text-gray-800"
                    style={{
                      ...FONTS.cardheading,
                      color: COLORS.black1,
                    }}
                  >
                    Working Effectively with Legacy Code
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row justify-between border-b-[1.17px] border-b-[#F3F4F6] pb-2 gap-1">
                  <span
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.black2,
                    }}
                  >
                    Author:
                  </span>
                  <span
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.black1,
                    }}
                  >
                    Michael Feathers
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row justify-between border-b-[1.17px] border-b-[#F3F4F6] pb-2 gap-1">
                  <span
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.black2,
                    }}
                  >
                    Category:
                  </span>
                  <span
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.black1,
                    }}
                  >
                    Software Engineering
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row justify-between border-b-[1.17px] border-b-[#F3F4F6] pb-2 gap-1">
                  <span
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.black2,
                    }}
                  >
                    Availability:
                  </span>
                  <span
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.green,
                    }}
                  >
                    3 of 5 available
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row justify-between border-b-[1.17px] border-b-[#F3F4F6] pb-2 gap-1">
                  <span
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.black2,
                    }}
                  >
                    Rack Location:
                  </span>
                  <span
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.black1,
                    }}
                  >
                    B-11
                  </span>
                </div>

                <div>
                  <label
                    className=" sm:text-sm"
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.black2,
                    }}
                  >
                    Request Type
                  </label>
                  <input
                    type="text"
                    placeholder="Enter request type..."
                    className="w-full mt-2 border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
                <button
                  onClick={() => setShowRequestPopup(false)}
                  className="flex-1  hover:bg-gray-300  py-2.5 rounded-md transition-colors"
                  style={{
                    ...FONTS.overdue_sub3_pop,
                    background: BACKGROUND.bg_dark_gray,
                  }}
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowRequestPopup(false);
                    setShowSuccessPopup(true);
                  }}
                  className="flex-1   text-white py-2.5 rounded-md transition-colors"
                  style={{
                    ...FONTS.overdue_sub3_pop,
                    background: BACKGROUND.bg_purple,
                  }}
                >
                  Submit Request
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Success Popup */}
      {showSuccessPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-3 sm:px-0">
          <div className="w-full max-w-lg bg-white rounded-xl shadow-lg overflow-hidden mx-auto">
            <div
              className="flex items-center justify-between  px-5 py-4"
              style={{
                background: BACKGROUND.bg_success,
              }}
            >
              <div className="flex items-center gap-3">
                <img src={tick} className="w-5 h-5" alt="tick" />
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
                onClick={() => setShowSuccessPopup(false)}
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
                <img src={tick} className="w-4 h-4 mt-1 shrink-0" alt="tick" />
                <p>
                  Book Request Submitted Successfully! You Will BE NOtified When{" "}
                  <span className="font-semibold">
                    "WORKING Effectively With LEgacy Code"{" "}
                  </span>{" "}
                  is Ready to Pickup
                </p>
              </div>
            </div>

            <div className="p-5 pt-0">
              <button
                onClick={() => setShowSuccessPopup(false)}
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
      {/* View Review Popup */}
      {showReviewPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-175 rounded-xl overflow-hidden mx-4">
            <div
              className="bg-green-100 px-5 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0"
              style={{
                background: BACKGROUND.bg_his_pop2,
              }}
            >
              <div className="flex items-center gap-3">
                <div className="bg-[linear-gradient(135deg,#00A63E_0%,#009966_100%)] p-2 rounded-full">
                  <img src={review} className="w-4 h-4" alt="review" />
                </div>
                <div>
                  <h2
                    className=" font-semibold text-base sm:text-lg"
                    style={{
                      ...FONTS.sub_head,
                      color: COLORS.black1,
                    }}
                  >
                    Your Review
                  </h2>
                  <p
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.black2,
                    }}
                  >
                    Review submitted on 2023-11-29
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowReviewPopup(false)}
                className="text-gray-600 hover:text-gray-800 text-lg self-end sm:self-auto"
              >
                ✕
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-4 sm:space-y-5">
              <div
                className="border-[1.17px] border-[#BEDBFF] rounded-lg p-4 flex items-center gap-4"
                style={{
                  background: BACKGROUND.bg_his_pop3,
                }}
              >
                <div
                  className=" p-3 rounded-lg shrink-0"
                  style={{
                    background: BACKGROUND.bg_blue,
                  }}
                >
                  <img src={request} className="w-5 h-5" alt="book" />
                </div>
                <div className="min-w-0">
                  <p
                    className="font-semibold text-gray-800 truncate"
                    style={{
                      ...FONTS.Request,
                      color: COLORS.black1,
                    }}
                  >
                    Code Complete
                  </p>
                  <p
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.black2,
                    }}
                  >
                    Steve McConnell
                  </p>
                  <p
                    className="text-xs text-gray-400"
                    style={{
                      ...FONTS.cardsub_heading,
                      color: COLORS.gray,
                    }}
                  >
                    Read: 2023-11-10 - 2023-11-28
                  </p>
                </div>
              </div>

              <div
                className=" border-[1.17px] border-[#FFF085] rounded-lg p-4"
                style={{
                  background: BACKGROUND.bg_lightyellow,
                }}
              >
                <p
                  className=" mb-2"
                  style={{
                    ...FONTS.cardheading,
                    color: COLORS.black2,
                  }}
                >
                  Your Rating
                </p>
                <div className="flex items-center gap-2">
                  {[...Array(4)].map((_, i) => (
                    <img key={i} src={star} className="w-5 h-5" alt="star" />
                  ))}
                  <span className="text-base sm:text-lg font-semibold text-yellow-600">
                    4/5
                  </span>
                </div>
              </div>

              <div className="bg-[#F9FAFB] border-[1.17px] border-[#E5E7EB] rounded-lg p-4">
                <p
                  className=" mb-1"
                  style={{
                    ...FONTS.cardheading,
                    color: COLORS.black2,
                  }}
                >
                  Review Title
                </p>
                <p
                  style={{
                    ...FONTS.Request,
                    color: COLORS.black1,
                  }}
                >
                  Comprehensive guide to writing better code
                </p>
              </div>

              <div className="bg-white border-[1.17px] border-[#E9D4FF] rounded-lg p-4">
                <p
                  style={{
                    ...FONTS.cardheading,
                    color: COLORS.black2,
                  }}
                >
                  Your Review
                </p>
                <p
                  style={{
                    ...FONTS.historypara,
                    color: COLORS.black2,
                  }}
                >
                  Incredibly thorough coverage of software construction. Some
                  sections feel a bit dated, but the core principles remain
                  relevant. Great reference book to have on your shelf.
                </p>
              </div>

              <div
                className=" border-[1.17px] border-[#B9F8CF] rounded-lg p-4 flex items-start gap-3"
                style={{
                  background: BACKGROUND.bg_lightgreen3,
                }}
              >
                <img src={tick} className="w-5 h-5 mt-1 shrink-0" alt="tick" />
                <div>
                  <p
                    style={{
                      ...FONTS.cardheading,
                      color: COLORS.green3,
                    }}
                  >
                    You recommended this book
                  </p>
                  <p
                    style={{
                      ...FONTS.cardsub_heading,
                      color: COLORS.green,
                    }}
                  >
                    You marked this book as recommended to other readers
                  </p>
                </div>
              </div>

              <div
                className=" border-[1.17px] border-[#BEDBFF] rounded-lg p-4 flex items-start gap-3"
                style={{
                  background: BACKGROUND.bg_lightblue3,
                }}
              >
                <img
                  src={alerticon1}
                  className="w-5 h-5 mt-1 shrink-0"
                  alt="alert"
                />
                <div>
                  <p
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.blue_text2,
                    }}
                  >
                    Review Status: Published
                  </p>
                  <p
                    style={{
                      ...FONTS.cardsub_heading,
                      color: COLORS.blue,
                    }}
                  >
                    Your review is visible to other library members and helps
                    them discover great books!
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
                <button
                  onClick={() => setShowReviewPopup(false)}
                  className="flex-1  hover:bg-gray-300  py-2.5 rounded-md transition-colors"
                  style={{
                    ...FONTS.overdue_sub3_pop,
                    color: COLORS.black2,
                    background: BACKGROUND.bg_dark_gray,
                  }}
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setShowReviewPopup(false);
                    setShowEditPopup(true);
                  }}
                  className="flex-1    py-2.5 rounded-md transition-colors"
                  style={{
                    ...FONTS.overdue_sub3_pop,
                    color: COLORS.white,
                    background: BACKGROUND.bg_his_pop4,
                  }}
                >
                  Edit Review
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Review Popup */}
      {showEditPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-175 rounded-xl overflow-hidden mx-4">
            <div
              className=" px-5 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0"
              style={{
                background: BACKGROUND.bg_his_pop2,
              }}
            >
              <div className="flex items-center gap-3">
                <div className="bg-[linear-gradient(135deg,#00A63E_0%,#009966_100%)] p-2 rounded-full">
                  <img src={review} className="w-4 h-4" alt="review" />
                </div>
                <div>
                  <h2
                    className=" font-semibold text-base sm:text-lg"
                    style={{
                      ...FONTS.sub_head,
                      color: COLORS.black1,
                    }}
                  >
                    Your Review
                  </h2>
                  <p
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.black2,
                    }}
                  >
                    Review submitted on 2023-12-21
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowEditPopup(false)}
                className="text-gray-600 hover:text-gray-800 text-lg self-end sm:self-auto"
              >
                ✕
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-4 sm:space-y-5">
              <div
                className="border-[1.17px] border-[#BEDBFF] rounded-lg p-4 flex items-center gap-4"
                style={{
                  background: BACKGROUND.bg_his_pop3,
                }}
              >
                <div
                  className=" p-3 rounded-lg shrink-0"
                  style={{
                    background: BACKGROUND.bg_blue,
                  }}
                >
                  <img src={request} className="w-5 h-5" alt="book" />
                </div>
                <div className="min-w-0">
                  <p
                    className=" truncate"
                    style={{
                      ...FONTS.Request,
                      color: COLORS.black1,
                    }}
                  >
                    The Pragmatic Programmer
                  </p>
                  <p
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.black2,
                    }}
                  >
                    Andrew Hunt
                  </p>
                  <p
                    style={{
                      ...FONTS.cardsub_heading,
                      color: COLORS.gray,
                    }}
                  >
                    Read: 2023-12-01 - 2023-12-20
                  </p>
                </div>
              </div>

              <div
                className=" border-[1.17px] border-[#FFF085] rounded-lg p-4"
                style={{
                  background: BACKGROUND.bg_lightyellow,
                }}
              >
                <p
                  className=" mb-2"
                  style={{
                    ...FONTS.cardheading,
                    color: COLORS.black2,
                  }}
                >
                  Your Rating
                </p>
                <div className="flex items-center gap-2">
                  {[...Array(4)].map((_, i) => (
                    <img key={i} src={star} className="w-5 h-5" alt="star" />
                  ))}
                  <span className="text-base sm:text-lg font-semibold text-yellow-600">
                    5/5
                  </span>
                </div>
              </div>

              <div className="bg-[#F9FAFB] border-[1.17px] border-[#E5E7EB] rounded-lg p-4">
                <p
                  className=" mb-1"
                  style={{
                    ...FONTS.cardheading,
                    color: COLORS.black2,
                  }}
                >
                  Review Title
                </p>
                <p
                  style={{
                    ...FONTS.Request,
                    color: COLORS.black1,
                  }}
                >
                  Comprehensive guide to writing better code
                </p>
              </div>

              <div className="bg-white border-[1.17px] border-[#E9D4FF] rounded-lg p-4">
                <p
                  style={{
                    ...FONTS.cardheading,
                    color: COLORS.black2,
                  }}
                >
                  Your Review
                </p>
                <p
                  style={{
                    ...FONTS.historypara,
                    color: COLORS.black2,
                  }}
                >
                  Incredibly thorough coverage of software construction. Some
                  sections feel a bit dated, but the core principles remain
                  relevant. Great reference book to have on your shelf.
                </p>
              </div>

              <div
                className=" border-[1.17px] border-[#B9F8CF] rounded-lg p-4 flex items-start gap-3"
                style={{
                  background: BACKGROUND.bg_lightgreen3,
                }}
              >
                <img src={tick} className="w-5 h-5 mt-1 shrink-0" alt="tick" />
                <div>
                  <p
                    style={{
                      ...FONTS.cardheading,
                      color: COLORS.green3,
                    }}
                  >
                    You recommended this book
                  </p>
                  <p
                    style={{
                      ...FONTS.cardsub_heading,
                      color: COLORS.green,
                    }}
                  >
                    You marked this book as recommended to other readers
                  </p>
                </div>
              </div>

              <div
                className=" border-[1.17px] border-[#BEDBFF] rounded-lg p-4 flex items-start gap-3"
                style={{
                  background: BACKGROUND.bg_lightblue3,
                }}
              >
                <img
                  src={alerticon1}
                  className="w-5 h-5 mt-1 shrink-0"
                  alt="alert"
                />
                <div>
                  <p
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.blue_text2,
                    }}
                  >
                    Review Status: Published
                  </p>
                  <p
                    style={{
                      ...FONTS.cardsub_heading,
                      color: COLORS.blue,
                    }}
                  >
                    Your review is visible to other library members and helps
                    them discover great books!
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
                <button
                  onClick={() => setShowEditPopup(false)}
                  className="flex-1  hover:bg-gray-300  py-2.5 rounded-md transition-colors"
                  style={{
                    ...FONTS.overdue_sub3_pop,
                    color: COLORS.black2,
                    background: BACKGROUND.bg_dark_gray,
                  }}
                >
                  Close
                </button>
                <button
                  className="flex-1    py-2.5 rounded-md transition-colors"
                  style={{
                    ...FONTS.overdue_sub3_pop,
                    color: COLORS.white,
                    background: BACKGROUND.bg_his_pop4,
                  }}
                >
                  Edit Review
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
