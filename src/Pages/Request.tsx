

import request1 from "../assets/request1.png";
import send from "../assets/send.png";
import request from "../assets/request.png";
import profile from "../assets/profile.png";
import { useState } from "react";
import clockwhite from "../assets/clock white.png";
import warningicon from "../assets/warningicon.png";
import success from "../assets/success.png";
import python from "../assets/python.png";
import { FONTS, COLORS, BACKGROUND } from "../UiConstants";
import close from "../assets/close.png";
import cancel from "../assets/cancel.png";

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

export default function MyRequests() {
  const [showRequestDetails, setShowRequestDetails] = useState(false);
  const [showCancelPopup, setShowCancelPopup] = useState(false);
  const [showCancelSuccess, setShowCancelSuccess] = useState(false);
  const [showRejectedDetails, setShowRejectedDetails] = useState(false);
  const [showEmailPreview, setShowEmailPreview] = useState(false);
  const [showDeclineEmail, setShowDeclineEmail] = useState(false);

  return (
    <div className="min-h-screen bg-white px-4 py-6 sm:px-6 lg:px-8">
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

      {/* HEADER */}
      <div
        className="  rounded-lg px-4 py-3 flex items-center gap-2 mb-6  mt-5  w-full sm:w-auto"
        style={{
          background: BACKGROUND.bg_lightyellow1,
        }}
      >
        <img src={request1} alt="icon" className="w-5 h-5 shrink-0" />
        <h2
          className="font-semibold text-gray-800 text-sm truncate"
          style={{
            ...FONTS.page_heading,
            color: COLORS.black1,
          }}
        >
          My Requests (4)
        </h2>
      </div>

      <div className="space-y-4">
        {/* CARD 1  */}
        <div className="bg-white rounded-lg p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row justify-between items-start gap-4">
          <div className="w-full sm:w-auto">
            <div className="flex flex-wrap items-center gap-6">
              <h3
                className="wrap-break-word "
                style={{
                  ...FONTS.section_head,
                  color: COLORS.black1,
                }}
              >
                The Art of Computer Programming
              </h3>
              <span
                className="px-3 py-1 rounded-full  ml-4  whitespace-nowrap"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.light_yellow,
                  background: BACKGROUND.bg_lightyellow2,
                }}
              >
                Pending
              </span>
              <span
                className="px-3 py-1 rounded-full  whitespace-nowrap"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.locationtaghome,
                  background: BACKGROUND.bg_home,
                }}
              >
                Normal
              </span>
            </div>
            <p
              className="text-xs text-gray-500 mt-1"
              style={{
                ...FONTS.section_column2,
                color: COLORS.sub_head,
              }}
            >
              by Donald Knuth
            </p>
            <p
              className="mt-2 "
              style={{
                ...FONTS.section_column1,
                color: COLORS.gray,
              }}
            >
              Request ID:
              <span
                className="ml-4"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.black1,
                }}
              >
                REQ-145
              </span>
              <span className="ml-4">
                Date:
                <span
                  className="ml-4"
                  style={{
                    ...FONTS.section_column2,
                    color: COLORS.black1,
                  }}
                >
                  2024-01-28
                </span>
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3 w-full sm:w-auto">
            <button
              onClick={() => setShowCancelPopup(true)}
              className="px-3 py-1.5  rounded-md  hover:bg-red-200 transition w-full sm:w-auto"
              style={{
                ...FONTS.section_column2,
                color: COLORS.cancel_request,
                background: BACKGROUND.bg_litepink3,
              }}
            >
              Cancel Request
            </button>

            {showCancelPopup && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6">
                <div className="w-full max-w-xl bg-white rounded-xl shadow-lg overflow-hidden mx-auto">
                  <div
                    className="flex items-center justify-between bg-yellow-100 px-5 py-4"
                    style={{
                      background: BACKGROUND.bg_yellow_request,
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0">
                        <span className="inline-flex items-center justify-center">
                          <img src={cancel} alt="close" className="w-8 h-8" />
                        </span>
                      </div>
                      <h2
                        style={{
                          ...FONTS.section_head,
                          color: COLORS.black1,
                        }}
                      >
                        Cancel Request
                      </h2>
                    </div>
                    <button
                      onClick={() => setShowCancelPopup(false)}
                      className="p-1 hover:opacity-70 transition"
                    >
                      <img src={close} alt="close" className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-6 space-y-5">
                    <div
                      className="flex gap-3  border border-red-300 rounded-lg p-4"
                      style={{
                        background: BACKGROUND.bg_litepink1,
                      }}
                    >
                      {" "}
                      <img
                        src={warningicon}
                        alt="warning"
                        className="w-5 h-5 mt-1 shrink-0"
                      />
                      <div
                        style={{
                          ...FONTS.overdue_sub3,
                          color: COLORS.alertoverdue_popup,
                        }}
                      >
                        <p
                          className="font-semibold"
                          style={{
                            ...FONTS.overdue_sub3,
                            color: COLORS.alertoverdue_popup,
                          }}
                        >
                          Are you sure?
                        </p>
                        <p
                          style={{
                            ...FONTS.overdue_sub3,
                            color: COLORS.alertoverduesub_popup,
                          }}
                        >
                          This action cannot be undone. You will need to submit
                          a new request if you change your mind.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4 text-sm">
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center pb-2 gap-1">
                        <span
                          style={{
                            ...FONTS.overdue_sub3,
                            color: COLORS.sub_head,
                          }}
                        >
                          Book Title:
                        </span>
                        <span
                          className=" wrap-break-words"
                          style={{
                            ...FONTS.cardheading,
                            color: COLORS.black1,
                          }}
                        >
                          The Art of Computer Programming
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center pb-2 gap-1">
                        <span
                          style={{
                            ...FONTS.overdue_sub3,
                            color: COLORS.sub_head,
                          }}
                        >
                          Author:
                        </span>
                        <span
                          style={{
                            ...FONTS.cardheading,
                            color: COLORS.black1,
                          }}
                        >
                          Donald Knuth
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-1">
                        <span
                          style={{
                            ...FONTS.overdue_sub3,
                            color: COLORS.sub_head,
                          }}
                        >
                          Request ID:
                        </span>
                        <span
                          style={{
                            ...FONTS.cardheading,
                            color: COLORS.black1,
                          }}
                        >
                          REQ-145
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 p-6 pt-0">
                    <button
                      onClick={() => setShowCancelPopup(false)}
                      className="w-full sm:w-1/2  py-2 rounded-lg hover:bg-gray-300 transition"
                      style={{
                        ...FONTS.overdue_sub3_pop,
                        background: BACKGROUND.bg_dark_gray,
                      }}
                    >
                      Keep Request
                    </button>
                    <button
                      onClick={() => {
                        setShowCancelPopup(false);
                        setShowCancelSuccess(true);
                      }}
                      className="w-full sm:w-1/2  py-2 rounded-lg hover:bg-red-700 transition"
                      style={{
                        ...FONTS.overdue_sub3_pop,
                        color: COLORS.white,
                        background: BACKGROUND.bg_red,
                      }}
                    >
                      Cancel Request
                    </button>
                  </div>
                </div>
              </div>
            )}

            <button
              onClick={() => setShowRequestDetails(true)}
              className="px-3 py-1.5  rounded-lg  shadow-[inset_0_0_7px_#00000059]  hover:bg-gray-50 transition w-full sm:w-auto"
              style={{
                ...FONTS.section_column2,
                color: COLORS.black1,
              }}
            >
              View Details
            </button>
          </div>
        </div>

        {/* CARD 2 */}
        <div className="bg-white rounded-lg p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row justify-between items-start gap-4">
          <div className="w-full sm:w-auto">
            <div className="flex flex-wrap items-center gap-2">
              <h3
                className=" wrap-break-words"
                style={{
                  ...FONTS.section_head,
                  color: COLORS.black1,
                }}
              >
                Clean Code
              </h3>
              <span
                className="px-3 py-1 ml-4 rounded-full  whitespace-nowrap"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.green,
                  background: BACKGROUND.bg_lightgreen1,
                }}
              >
                Approved
              </span>
              <span
                className="px-3 py-1 rounded-full  whitespace-nowrap"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.red,
                  background: BACKGROUND.bg_litepink4,
                }}
              >
                High
              </span>
            </div>
            <p
              className=" mt-1"
              style={{
                ...FONTS.section_column2,
                color: COLORS.sub_head,
              }}
            >
              by Robert C. Martin
            </p>
            <p
              className="mt-2 "
              style={{
                ...FONTS.section_column1,
                color: COLORS.gray,
              }}
            >
              Request ID:
              <span
                className="ml-4"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.black1,
                }}
              >
                REQ-145
              </span>
              <span className="ml-4">
                Date:
                <span
                  className="ml-4"
                  style={{
                    ...FONTS.section_column2,
                    color: COLORS.black1,
                  }}
                >
                  2024-01-28
                </span>
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3 w-full sm:w-auto">
            <button
              onClick={() => setShowEmailPreview(true)}
              className="px-3 py-1.5  rounded-lg   shadow-[inset_0_0_7px_#00000059]  hover:bg-gray-50 transition w-full sm:w-auto"
              style={{
                ...FONTS.section_column2,
                color: COLORS.black1,
              }}
            >
              View Details
            </button>
          </div>
        </div>

        {/* CARD 3 - Rejected */}
        <div className="bg-white rounded-lg p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row justify-between items-start gap-4">
          <div className="w-full sm:w-auto">
            <div className="flex flex-wrap items-center gap-2">
              <h3
                className=" wrap-break-words"
                style={{
                  ...FONTS.section_head,
                  color: COLORS.black1,
                }}
              >
                Refactoring
              </h3>
              <span
                className="px-3 py-1  ml-4 rounded-full whitespace-nowrap"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.locationtaghome,
                  background: BACKGROUND.bg_home,
                }}
              >
                Normal
              </span>
              <span
                className="px-3 py-1  rounded-full  whitespace-nowrap"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.red,
                  background: BACKGROUND.bg_litepink4,
                }}
              >
                Rejected
              </span>
            </div>
            <p
              className=" mt-1"
              style={{
                ...FONTS.section_column2,
                color: COLORS.sub_head,
              }}
            >
              by Martin Fowler
            </p>
            <p
              className=" mt-2 wrap-break-words"
              style={{
                ...FONTS.section_column2,
                color: COLORS.red,
              }}
            >
              Reason: Book already issued to you
            </p>
            <p
              className="mt-2 "
              style={{
                ...FONTS.section_column1,
                color: COLORS.gray,
              }}
            >
              Request ID:
              <span
                className="ml-4"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.black1,
                }}
              >
                REQ-145
              </span>
              <span className="ml-4">
                Date:
                <span
                  className="ml-4"
                  style={{
                    ...FONTS.section_column2,
                    color: COLORS.black1,
                  }}
                >
                  2024-01-28
                </span>
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3 w-full sm:w-auto">
            {/* <button
              onClick={() => setShowDeclineEmail(true)}
              className="px-3 py-1.5  rounded-lg shadow-[inset_0_0_7px_#00000059]  hover:bg-gray-50 transition w-full sm:w-auto"
              style={{
                ...FONTS.section_column2,
                color: COLORS.black1,
              }}
            >
              View Details
            </button> */}

            <button
              onClick={() => setShowRejectedDetails(true)}
              className="px-3 py-1.5  rounded-lg shadow-[inset_0_0_7px_#00000059]  hover:bg-gray-50 transition w-full sm:w-auto"
              style={{
                ...FONTS.section_column2,
                color: COLORS.black1,
              }}
            >
              View Details
            </button>
          </div>
        </div>

        {/* CARD 4 - Completed */}
        <div className="bg-white rounded-lg p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row justify-between items-start gap-4">
          <div className="w-full sm:w-auto">
            <div className="flex flex-wrap items-center gap-2">
              <h3
                className=" wrap-break-words"
                style={{
                  ...FONTS.section_head,
                  color: COLORS.black1,
                }}
              >
                Structure and Interpretation of Computer Programs
              </h3>
              <span
                className="px-3 py-1 ml-4 rounded-full whitespace-nowrap"
                style={{
                  ...FONTS.overdue_sub4,
                  color: COLORS.black,
                  background: BACKGROUND.bg_gray,
                }}
              >
                Completed
              </span>
              <span
                className="px-3 py-1  rounded-full  whitespace-nowrap"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.locationtaghome,
                  background: BACKGROUND.bg_home,
                }}
              >
                Normal
              </span>
            </div>
            <p
              className=" mt-1"
              style={{
                ...FONTS.section_column2,
                color: COLORS.sub_head,
              }}
            >
              by Harold Abelson
            </p>
            <p
              className="mt-2 "
              style={{
                ...FONTS.section_column1,
                color: COLORS.gray,
              }}
            >
              Request ID:
              <span
                className="ml-4"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.black1,
                }}
              >
                REQ-145
              </span>
              <span className="ml-4">
                Date:
                <span
                  className="ml-4"
                  style={{
                    ...FONTS.section_column2,
                    color: COLORS.black1,
                  }}
                >
                  2024-01-28
                </span>
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3 w-full sm:w-auto">
            {/* <button className="px-3 py-1.5  rounded-lg  shadow-[inset_0_0_7px_#00000059]  hover:bg-gray-50 transition w-full sm:w-auto">
              View Details
            </button> */}
            <button
              onClick={() => setShowDeclineEmail(true)}
              className="px-3 py-1.5  rounded-lg shadow-[inset_0_0_7px_#00000059]  hover:bg-gray-50 transition w-full sm:w-auto"
              style={{
                ...FONTS.section_column2,
                color: COLORS.black1,
              }}
            >
              View Details
            </button>
          </div>
        </div>
      </div>

      {/* REQUEST DETAIL MODAL (Approved) */}
      {showRequestDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6">
          <div className="w-full max-w-xl bg-white rounded-xl shadow-lg overflow-hidden mx-auto">
            <div
              className="flex items-center justify-between  px-5 py-4"
              style={{
                background: BACKGROUND.bg_yellow_request1,
              }}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#F54900] rounded-full flex items-center justify-center shrink-0">
                  <img src={clockwhite} alt="icon" className="w-4 h-4" />
                </div>
                <h2
                  className="text-lg font-semibold text-gray-800"
                  style={{
                    ...FONTS.page_heading,
                    color: COLORS.black1,
                  }}
                >
                  Request Details
                </h2>
              </div>
              <button
                onClick={() => setShowRequestDetails(false)}
                className="text-gray-600 hover:text-gray-900"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <h3
                  className="text-lg font-semibold text-gray-800 wrap-break-words"
                  style={{
                    ...FONTS.page_subheading,
                    color: COLORS.black1,
                  }}
                >
                  Clean Code
                </h3>
                <p
                  style={{
                    ...FONTS.overdue_sub1,
                    color: COLORS.sub_head,
                  }}
                >
                  by Robert C. Martin
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-10 text-sm">
                <div className="space-y-3">
                  <p
                    style={{
                      ...FONTS.section_column1,
                      color: COLORS.gray,
                    }}
                  >
                    Request ID
                  </p>
                  <p
                    style={{
                      ...FONTS.section_column1,
                      color: COLORS.black1,
                    }}
                  >
                    REQ-142
                  </p>
                </div>
                <div className="space-y-3">
                  <p
                    style={{
                      ...FONTS.section_column1,
                      color: COLORS.gray,
                    }}
                  >
                    Request Date
                  </p>
                  <p
                    style={{
                      ...FONTS.section_column1,
                      color: COLORS.black1,
                    }}
                  >
                    2024-01-26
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
                    className="wrap-break-words"
                    style={{
                      ...FONTS.section_column1,
                      color: COLORS.black1,
                    }}
                  >
                    978-0132350884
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
                    className="px-3 py-1  rounded-full inline-block"
                    style={{
                      ...FONTS.overdue_sub4,
                      color: COLORS.green,
                      background: BACKGROUND.bg_lightgreen1,
                    }}
                  >
                    Approved
                  </span>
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
                    className=" wrap-break-words"
                    style={{
                      ...FONTS.section_column1,
                      color: COLORS.black1,
                    }}
                  >
                    Software Engineering
                  </p>
                </div>
                <div className="space-y-3">
                  <p
                    style={{
                      ...FONTS.section_column1,
                      color: COLORS.gray,
                    }}
                  >
                    Priority
                  </p>
                  <span
                    className="px-3 py-1  rounded-full  inline-block"
                    style={{
                      ...FONTS.overdue_sub4,
                      color: COLORS.brown,
                      background: BACKGROUND.bg_litepink3,
                    }}
                  >
                    High
                  </span>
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
                    B-03
                  </p>
                </div>
                <div className="space-y-3">
                  <p
                    style={{
                      ...FONTS.section_column1,
                      color: COLORS.gray,
                    }}
                  >
                    Approved Date
                  </p>
                  <p
                    style={{
                      ...FONTS.section_column1,
                      color: COLORS.green,
                    }}
                  >
                    2024-01-27
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 pt-0">
              <button
                onClick={() => setShowRequestDetails(false)}
                className="w-full  py-2 rounded-lg hover:bg-gray-300 transition"
                style={{
                  ...FONTS.overdue_sub3_pop,
                  background: BACKGROUND.bg_gray,
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CANCEL SUCCESS  */}
      {showCancelSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6">
          <div className="w-full max-w-xl bg-white rounded-xl shadow-lg overflow-hidden mx-auto">
            <div
              className="flex items-center justify-between px-5 py-4"
              style={{ background: BACKGROUND.bg_success }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: BACKGROUND.bg_green }}
                >
                  <img src={success} alt="success" className="w-4 h-4" />
                </div>

                <h2
                  style={{
                    ...FONTS.page_heading,
                    color: COLORS.black1,
                  }}
                >
                  Success!
                </h2>
              </div>

              <button
                onClick={() => setShowCancelSuccess(false)}
                className="hover:opacity-70"
              >
                <img src={close} alt="close" className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6">
              <div
                className="flex gap-3 rounded-lg p-4 text-sm"
                style={{
                  background: BACKGROUND.bg_lightgreen,
                  color: COLORS.green,
                  ...FONTS.overdue_sub3,
                }}
              >
                <img
                  src={success}
                  alt="success"
                  className="w-5 h-5 mt-1 shrink-0"
                />

                <p className="wrap-break-words">
                  Request <span className="font-semibold">REQ-145</span> for
                  <span className="font-semibold">
                    {" "}
                    “The Art of Computer Programming”
                  </span>{" "}
                  has been cancelled successfully.
                </p>
              </div>
            </div>

            <div className="p-5 pt-0">
              <button
                onClick={() => setShowCancelSuccess(false)}
                className="w-full py-2 rounded-lg transition hover:opacity-90"
                style={{
                  background: BACKGROUND.bg_green,
                  color: COLORS.white,
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* REJECTED DETAILS MODAL */}
      {showRejectedDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6">
          <div className="w-full max-w-xl bg-white rounded-xl shadow-lg overflow-hidden mx-auto">
            <div className="flex items-center justify-between bg-yellow-100 px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#F54900] rounded-full flex items-center justify-center shrink-0">
                  <img src={clockwhite} alt="icon" className="w-4 h-4" />
                </div>
                <h2
                  style={{
                    ...FONTS.page_heading,
                    color: COLORS.black1,
                  }}
                >
                  Request Details
                </h2>
              </div>
              <button
                onClick={() => setShowRejectedDetails(false)}
                className="text-gray-600 hover:text-gray-900"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h3
                  className=" wrap-break-words"
                  style={{
                    ...FONTS.page_subheading,
                    color: COLORS.black1,
                  }}
                >
                  Refactoring
                </h3>
                <p
                  style={{
                    ...FONTS.overdue_sub1,
                    color: COLORS.sub_head,
                  }}
                >
                  by Martin Fowler
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-10 text-sm">
                <div className="space-y-3">
                  <p
                    style={{
                      ...FONTS.section_column1,
                      color: COLORS.gray,
                    }}
                  >
                    Request ID
                  </p>
                  <p
                    style={{
                      ...FONTS.section_column1,
                      color: COLORS.black1,
                    }}
                  >
                    REQ-138
                  </p>
                </div>
                <div className="space-y-3">
                  <p
                    style={{
                      ...FONTS.section_column1,
                      color: COLORS.gray,
                    }}
                  >
                    Request Date
                  </p>
                  <p
                    style={{
                      ...FONTS.section_column1,
                      color: COLORS.black1,
                    }}
                  >
                    2024-01-20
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
                    className=" wrap-break-words"
                    style={{
                      ...FONTS.section_column1,
                      color: COLORS.black1,
                    }}
                  >
                    978-0134757599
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
                  <span className="px-3 py-1 text-xs rounded-full bg-red-100 text-red-600 inline-block">
                    Rejected
                  </span>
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
                    className=" wrap-break-words"
                    style={{
                      ...FONTS.section_column1,
                      color: COLORS.black1,
                    }}
                  >
                    Software Engineering
                  </p>
                </div>
                <div className="space-y-3">
                  <p
                    className="text-gray-400"
                    style={{
                      ...FONTS.section_column1,
                      color: COLORS.gray,
                    }}
                  >
                    Priority
                  </p>
                  <span className="px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-600 inline-block">
                    Normal
                  </span>
                </div>
              </div>

              <div
                className=" border border-red-300 rounded-lg p-4"
                style={{
                  background: BACKGROUND.bg_litepink1,
                }}
              >
                <p
                  className=" mb-1"
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.brown,
                  }}
                >
                  Rejection Reason
                </p>
                <p className="text-sm text-red-600 wrap-break-words">
                  Book already issued to you
                </p>
              </div>
            </div>

            <div className="p-5 pt-0">
              <button
                onClick={() => setShowRejectedDetails(false)}
                className="w-full   py-2 rounded-lg hover:bg-gray-300 transition"
                style={{
                  background: BACKGROUND.bg_dark_gray,
                  color: COLORS.black2,
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EMAIL PREVIEW */}
      {showEmailPreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6">
          <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg overflow-hidden mx-auto">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-6 py-4 gap-2">
              <div>
                <h2
                  className="text-lg font-semibold text-gray-800"
                  style={{
                    ...FONTS.page_heading,
                    color: COLORS.black1,
                  }}
                >
                  Email Preview
                </h2>
                <p
                  className="text-xs text-gray-500"
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.gray3,
                  }}
                >
                  Live preview of approval email
                </p>
              </div>
              <button
                onClick={() => setShowEmailPreview(false)}
                className="text-gray-600 hover:text-gray-900"
              >
                ✕
              </button>
            </div>

            <div className="bg-green-600 text-white text-center py-4 max-w-xl mx-auto mt-2 rounded-lg px-4">
              <div className="flex flex-col items-center gap-1">
                <img src={success} alt="icon" className="w-8 h-8" />
                <h3
                  style={{
                    ...FONTS.email_approved,
                  }}
                >
                  Book Approved!
                </h3>
                <p
                  className="text-sm"
                  style={{
                    ...FONTS.overdue_sub3,
                  }}
                >
                  Your rental has been approved
                </p>
              </div>
            </div>

            <div className="p-6 space-y-5">
              <p
                style={{
                  ...FONTS.Request,
                }}
              >
                Hi Arun Kumar ,
              </p>
              <p
                style={{
                  ...FONTS.overdue_sub6,
                  color: COLORS.sub_head,
                }}
              >
                Great news! Your book rental request has been{" "}
                <span className="text-green-600 font-semibold">Approved</span>.
                Here are the details of the book you'll be renting:
              </p>

              <div
                className=" rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4"
                style={{
                  background: BACKGROUND.bg_gray1,
                }}
              >
                <div className="w-20 h-24 bg-white rounded-lg flex items-center justify-center shadow-sm shrink-0">
                  <img
                    src={python}
                    alt="book"
                    className="w-14 h-20 object-contain"
                  />
                </div>
                <div className="flex-1 w-full">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <h4
                      className=" wrap-break-words"
                      style={{
                        ...FONTS.browseBooks_cardhead,
                        color: COLORS.black1,
                      }}
                    >
                      The Pragmatic Programmer
                    </h4>
                    <span
                      className="px-3 py-1 text-xs rounded-full  flex items-center gap-1 whitespace-nowrap"
                      style={{
                        ...FONTS.approved,
                        color: COLORS.green,
                        background: BACKGROUND.bg_lightgreen1,
                      }}
                    >
                      <img src={success} className="w-3 h-3" />
                      Approved
                    </span>
                  </div>
                  <p
                    className="mt-1"
                    style={{
                      ...FONTS.overdue_sub6,
                      color: COLORS.sub_head,
                    }}
                  >
                    by Steve McConnell
                  </p>
                  <p
                    className=" mt-1"
                    style={{
                      ...FONTS.section_column2,
                      color: COLORS.sub_head,
                    }}
                  >
                    Total No of Pages : 205
                  </p>
                  <span
                    className="inline-block mt-2 px-3 py-1 text-xs  text-white rounded-md"
                    style={{
                      background: BACKGROUND.bg_green,
                    }}
                  >
                    ✓ Ready to Rent
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DECLINE EMAIL PREVIEW */}
      {showDeclineEmail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6">
          <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg overflow-hidden mx-auto">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-6 py-4 gap-2">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  Email Preview
                </h2>
                <p
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.gray3,
                  }}
                >
                  Live preview of Decline email
                </p>
              </div>
              <button
                onClick={() => setShowDeclineEmail(false)}
                className="text-gray-600 hover:text-gray-900"
              >
                ✕
              </button>
            </div>

            <div className="bg-red-600 text-white text-center py-4 max-w-xl mx-auto mt-2 rounded-lg px-4">
              <div className="flex flex-col items-center gap-1">
                <img src={warningicon} alt="icon" className="w-8 h-8" />
                <h3
                  style={{
                    ...FONTS.email_approved,
                  }}
                >
                  Book Declined!
                </h3>
                <p
                  className="text-sm"
                  style={{
                    ...FONTS.overdue_sub6,
                  }}
                >
                  Your rental has been declined
                </p>
              </div>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm font-semibold">Hi Arun Kumar ,</p>
              <p className="text-sm text-gray-600 wrap-break-words">
                Apologies! Your book rental request has been{" "}
                <span className="text-red-600 font-semibold">Declined</span> due
                to insufficient stock. New books will be arriving next Monday.
              </p>

              <div className="bg-gray-100 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4">
                <div className="w-20 h-24 bg-white rounded-lg flex items-center justify-center shadow-sm shrink-0">
                  <img
                    src={python}
                    alt="book"
                    className="w-14 h-20 object-contain"
                  />
                </div>
                <div className="flex-1 w-full">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <h4 className="font-semibold wrap-break-words">
                      The Pragmatic Programmer
                    </h4>
                    <span className="px-3 py-1 text-xs rounded-full bg-red-100 text-red-600 flex items-center gap-1 whitespace-nowrap">
                      <img src={warningicon} className="w-3 h-3" />
                      Declined
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    by Steve McConnell
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Total No of Pages : 205
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STATS CARDS */}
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
  );
}
