import booksIcon from "../assets/bookcard.png";
import pendingIcon from "../assets/clockcard.png";
import reserveIcon from "../assets/calendorcard.png";
import overdueIcon from "../assets/notcard.png";
import fineIcon from "../assets/dollrcard.png";
import alertIcon from "../assets/overdue.png";
import doller from "../assets/doller.png";
import warningicon from "../assets/warningicon.png";
import finealert from "../assets/finealert.png";
import alerticon from "../assets/alerticon.png";
import viewall from "../assets/viewall.png";
import send1 from "../assets/send1.png";
import arrow from "../assets/arrow.png";
import bluebook from "../assets/bluebook.png";
import arrow2 from "../assets/arrow2.png";
import damage from "../assets/damage.png";
import close from "../assets/close.png";
import clockwhite from "../assets/clock white.png";

import send from "../assets/send.png";
import request from "../assets/request.png";
import profile from "../assets/profile.png";
import { useState } from "react";
import { FONTS,COLORS,BACKGROUND } from "../UiConstants";

const DashboardTop = () => {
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

  const requests = [
    {
      title: "The Art of Computer Programming",
      author: "by Donald Knuth",
      requestId: "REQ-145",
      date: "2024-01-28",
      status: "Pending",
      priority: "Normal",
    },
    {
      title: "The Art of Computer Programming",
      author: "by Donald Knuth",
      requestId: "REQ-145",
      date: "2024-01-28",
      status: "Approved",
      priority: "High",
    },
  ];

  const books = [
    {
      title: "Design Patterns",
      author: "Gang of Four",
      issueId: "ISS-089",
      issueDate: "2024-01-15",
      dueDate: "2024-02-05",
      rack: "A-12",
      location: "Home",
      status: "Active",
    },

    {
      title: "Design Patterns",
      author: "Gang of Four",
      issueId: "ISS-089",
      issueDate: "2024-01-15",
      dueDate: "2024-02-05",
      rack: "A-12",
      location: "Home",
      status: "Active",
    },

    {
      title: "Design Patterns",
      author: "Gang of Four",
      issueId: "ISS-089",
      issueDate: "2024-01-15",
      dueDate: "2024-02-05",
      rack: "A-12",
      location: "In-Library",
      status: "Active",
    },

    {
      title: "You Don't Know JS",
      author: "Kyle Simpson",
      issueId: "ISS-089",
      issueDate: "2024-01-15",
      dueDate: "2024-02-05",
      fine: "₹55",
      rack: "A-12",
      location: "Home",
      status: "Overdue",
    },

    {
      title: "You Don't Know JS",
      author: "Kyle Simpson",
      issueId: "ISS-089",
      issueDate: "2024-01-15",
      dueDate: "2024-02-05",
      fine: "₹55",
      rack: "A-12",
      location: "Home",
      status: "Overdue",
    },
    {
      title: "You Don't Know JS",
      author: "Kyle Simpson",
      issueId: "ISS-089",
      issueDate: "2024-01-15",
      dueDate: "2024-02-05",
      fine: "₹55",
      rack: "A-12",
      location: "In-Library",
      status: "Overdue",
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
      iconBg: "bg-[#00c950]",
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
      iconBg: "bg-[#2B7FFF]",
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
      iconBg: "bg-[#AD46FF]",
      text: "text-purple-700",
      subText: "text-purple-600",
    },
  ];

  const [showPopup, setShowPopup] = useState(false);
  const [showConfirmPopup, setShowConfirmPopup] = useState(false);
  const [showDamagePopup, setShowDamagePopup] = useState(false);
  const [showConfirmLost, setShowConfirmLost] = useState(false);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {cards.map((item, index) => (
          <div
            key={index}
            className={`${item.bg} text-white rounded-xl p-4
             w-full min-h-35
              flex flex-col justify-between`}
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
        className=" rounded-xl p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        style={{ background: BACKGROUND.bg_red, color: COLORS.white }}
      >
        <div className="flex gap-3">
          <div
            className="w-12 h-12 rounded-full  flex items-center justify-center"
            style={{ background: BACKGROUND.bg_red, color: COLORS.alert_bg }}
          >
            <div
              className="w-9 h-9 flex items-center justify-center rounded-full"
              style={{ background: BACKGROUND.bg_brown }}
            >
              <img src={alertIcon} className="w-5 h-5 object-contain" alt="" />
            </div>
          </div>

          <div>
            <h3
              className="font-semibold text-lg  leading-tight"
              style={{ ...FONTS.overdue, color: COLORS.white }}
            >
              Overdue Books Alert!
            </h3>
            <p
              className="text-sm leading-tight mt-4"
              style={{ ...FONTS.overdue_sub1, color: COLORS.white }}
            >
              You have 4 overdue books with a total fine of ₹215
            </p>
            <div
              className="flex flex-wrap gap-x-6 gap-y-1 text-xs opacity-90 mt-4"
              style={{ ...FONTS.overdue_sub2, color: COLORS.white }}
            >
              <span className="flex items-center gap-1">
                <img src={doller} className="w-4 h-4" alt="" />
                Fine Rate: ₹5 per day
              </span>
              <span className="flex items-center gap-1">
                <img src={clockwhite} className="w-4 h-4" alt="" />
                Please return immediately
              </span>
            </div>
          </div>
        </div>
        <button
          onClick={() => setShowPopup(true)}
          className="  px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-red-100 transition w-full sm:w-auto text-center"
          style={{
            ...FONTS.requestbutton,
            color: COLORS.red,
            background: BACKGROUND.bg_white,
          }}
        >
          View Overdue Books
        </button>
      </div>

      <div className="p-4 bg-white rounded-lg shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)] space-y-4">
        {showPopup && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
            <div className="bg-white w-full max-w-2xl rounded-lg shadow-xl flex flex-col max-h-[90vh]">
              <div
                className="flex items-center justify-between px-5 py-3 
 shrink-0"
                style={{
                  background: BACKGROUND.bookdetail_pop,
                }}
              >
                <div
                  className="flex items-center gap-2 "
                  style={{
                    ...FONTS.page_heading,
                    color: COLORS.black1,
                  }}
                >
                  <img src={bluebook} className="w-4 h-4" alt="" />
                  Book Details
                </div>
                <button
                  onClick={() => setShowPopup(false)}
                  className="w-8 h-8 flex items-center justify-center"
                  aria-label="Close"
                >
                  <img src={close} alt="close" className="w-4 h-4" />
                </button>
              </div>

              <div className="px-6 py-5 space-y-4 text-sm overflow-y-auto">
                <div>
                  <h2
                    className="text-base font-semibold text-gray-900"
                    style={{
                      ...FONTS.overdue,
                      color: COLORS.black1,
                    }}
                  >
                    You Don't Know JS
                  </h2>
                  <p
                    className="text-xs text-gray-500 mt-1"
                    style={{
                      ...FONTS.overdue_sub1,
                      color: COLORS.black1,
                    }}
                  >
                    by Kyle Simpson
                  </p>
                </div>
                <div className="border border-red-300 bg-red-50 rounded-md p-3 text-xs text-red-600">
                  <div className="flex items-start gap-2">
                    <img src={warningicon} className="w-4 h-4 mt-0.5" alt="" />
                    <div>
                      <p
                        className="font-medium"
                        style={{
                          ...FONTS.overdue_sub3,
                          color: COLORS.alertoverdue_popup,
                        }}
                      >
                        This book is overdue!
                      </p>
                      <p
                        className="mt-1"
                        style={{
                          ...FONTS.overdue_sub3,
                          color: COLORS.alertoverduesub_popup,
                        }}
                      >
                        Overdue by 11 days. Current Fine: ₹55 (₹5 per day)
                      </p>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-y-4 gap-x-6 sm:gap-x-8 text-xs">
                  <div className="mt-1">
                    <p
                      style={{
                        ...FONTS.section_column1,
                        color: COLORS.gray,
                      }}
                    >
                      Issue ID
                    </p>
                    <p
                      className="mt-1"
                      style={{
                        ...FONTS.overdue_sub3,
                        color: COLORS.black1,
                      }}
                    >
                      ISS-082
                    </p>
                  </div>
                  <div>
                    <p
                      style={{
                        ...FONTS.section_column1,
                        color: COLORS.gray,
                      }}
                    >
                      Issue Date
                    </p>
                    <p
                      className="mt-1"
                      style={{
                        ...FONTS.overdue_sub3,
                        color: COLORS.black1,
                      }}
                    >
                      2023-12-28
                    </p>
                  </div>
                  <div>
                    <p
                      style={{
                        ...FONTS.section_column1,
                        color: COLORS.gray,
                      }}
                    >
                      ISBN
                    </p>
                    <p
                      className="mt-1"
                      style={{
                        ...FONTS.overdue_sub3,
                        color: COLORS.black1,
                      }}
                    >
                      978-1491904244
                    </p>
                  </div>
                  <div>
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
                  <div>
                    <p
                      style={{
                        ...FONTS.section_column1,
                        color: COLORS.gray,
                      }}
                    >
                      Category
                    </p>
                    <p
                      className="mt-1"
                      style={{
                        ...FONTS.overdue_sub3,
                        color: COLORS.black1,
                      }}
                    >
                      {" "}
                      Programming
                    </p>
                  </div>
                  <div>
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
                  <div>
                    <p
                      style={{
                        ...FONTS.section_column1,
                        color: COLORS.gray,
                      }}
                    >
                      Rack Location
                    </p>
                    <p
                      className="mt-1"
                      style={{
                        ...FONTS.overdue_sub3,
                        color: COLORS.black1,
                      }}
                    >
                      B-15
                    </p>
                  </div>
                  <div>
                    <p
                      style={{
                        ...FONTS.section_column1,
                        color: COLORS.gray,
                      }}
                    >
                      Issue Type
                    </p>
                    <p
                      className="mt-1  w-10 h-5 text-center"
                      style={{
                        ...FONTS.overdue_sub3,
                        color: COLORS.locationtaghome,
                        background: BACKGROUND.bg_home1,
                      }}
                    >
                      Home
                    </p>
                  </div>
                  <div>
                    <p
                      style={{
                        ...FONTS.section_column1,
                        color: COLORS.gray,
                      }}
                    >
                      Fine Amount
                    </p>
                    <p
                      className="mt-1"
                      style={{
                        ...FONTS.requestbutton,
                        color: COLORS.red,
                      }}
                    >
                      ₹55
                    </p>
                  </div>
                  <div>
                    <p
                      style={{
                        ...FONTS.section_column1,
                        color: COLORS.gray,
                      }}
                    >
                      Status
                    </p>
                    <p className="mt-1 text-red-600">Overdue</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                  <div
                    className="border border-[#E7000B]
 rounded-md p-3 text-xs bg-white"
                  >
                    <div
                      className="flex items-center gap-2 "
                      style={{
                        ...FONTS.Know_js,
                      }}
                    >
                      <img src={warningicon} className="w-4 h-4" alt="" />
                      Lost
                    </div>
                    <p
                      className=" mt-2"
                      style={{
                        ...FONTS.overdue_sub3,
                      }}
                    >
                      Book has been lost or reported as theft
                    </p>
                  </div>
                  <div
                    className="border border-[#F0B100]
                             rounded-md p-3 text-xs  shadow-[inset_0px_0px_14px_0px_#F0B100]
                        bg-white"
                  >
                    <div
                      className="flex items-center gap-2 "
                      style={{
                        ...FONTS.Know_js,
                      }}
                    >
                      <img src={damage} className="w-4 h-4" alt="" />
                      DAMAGED
                    </div>
                    <p
                      className=" mt-2"
                      style={{
                        ...FONTS.overdue_sub3,
                      }}
                    >
                      Book requires maintenance or repair
                    </p>
                  </div>
                </div>

                <div className="mt-3">
                  <h3
                    className=" mb-2"
                    style={{
                      ...FONTS.pop_lasthead,
                    }}
                  >
                    Damage Details
                  </h3>

                  <div className="bg-gray-100 rounded-md p-3 text-xs">
                    <p
                      className="flex justify-between"
                      style={{
                        ...FONTS.section_column1,
                      }}
                    >
                      <span>Lost Amount (₹) :</span>
                      <span>₹200</span>
                    </p>
                    <p className="flex justify-between mt-1">
                      <span>Fine Amount (₹) :</span>
                      <span>₹100</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 px-6 py-4 bg-white shrink-0">
                <button
                  onClick={() => setShowPopup(false)}
                  className="px-9 py-2  rounded-md  border border-[#99A1AF]
"
                  style={{
                    ...FONTS.close,
                    color: COLORS.close,
                  }}
                >
                  Close
                </button>
                <button
                  onClick={() => setShowConfirmPopup(true)}
                  className="px-8 py-2 text-xs  rounded-md"
                  style={{
                    ...FONTS.requestbutton,
                    color: COLORS.white,
                    background: BACKGROUND.bg_proceed_yellow,
                  }}
                >
                  Processed
                </button>
              </div>
            </div>
          </div>
        )}

        {showConfirmPopup && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
            <div
              className="bg-white w-full max-w-2xl rounded-lg border-b border-b-[#99A1AF]
 flex flex-col max-h-[90vh]"
            >
              <div
                className="flex items-center justify-between px-5 py-3 border-b border-b-[#99A1AF]
 shrink-0"
              >
                <h2
                  className=""
                  style={{
                    ...FONTS.page_heading,
                    color: COLORS.black,
                    background: BACKGROUND.bg_white,
                  }}
                >
                  Confirm Not Returned Status
                </h2>
                <button
                  onClick={() => setShowConfirmPopup(false)}
                  className="p-1"
                >
                  <img src={close} className="w-4 h-4" alt="" />
                </button>
              </div>
              <div className="overflow-y-auto px-6 py-5 space-y-6 text-sm">
                <div>
                  <h3
                    className="font-semibold text-gray-800 mb-3"
                    style={{
                      ...FONTS.page_heading2,
                      color: COLORS.black,
                    }}
                  >
                    Book Details
                  </h3>
                  <div className="bg-gray-100 rounded-lg p-4 grid grid-cols-2 gap-y-4 gap-x-6 sm:gap-x-10 text-xs">
                    <div>
                      <p
                        className="text-gray-400"
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Issue ID
                      </p>
                      <p
                        style={{
                          ...FONTS.overdue_sub3_pop,
                          color: COLORS.black1,
                        }}
                      >
                        ISS-082
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Issue Date
                      </p>
                      <p
                        style={{
                          ...FONTS.overdue_sub3_pop,
                          color: COLORS.black1,
                        }}
                      >
                        2023-12-28
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        ISBN
                      </p>
                      <p
                        style={{
                          ...FONTS.overdue_sub3_pop,
                          color: COLORS.black1,
                        }}
                      >
                        978-1491904244
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Due Date
                      </p>
                      <p
                        style={{
                          ...FONTS.overdue_sub3_pop,
                          color: COLORS.red,
                        }}
                      >
                        2024-01-18
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Category
                      </p>
                      <p
                        style={{
                          ...FONTS.overdue_sub3_pop,
                          color: COLORS.black1,
                        }}
                      >
                        Programming
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Overdue by
                      </p>
                      <p
                        style={{
                          ...FONTS.overdue_sub3_pop,
                          color: COLORS.red,
                        }}
                      >
                        11 days
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Rack Location
                      </p>
                      <p
                        style={{
                          ...FONTS.overdue_sub3_pop,
                          color: COLORS.black1,
                        }}
                      >
                        B-15
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Issue Type
                      </p>
                      <span
                        className="text-blue-600 bg-[#DBEAFE] px-2 py-0.5 rounded-full text-xs inline-block w-fit"
                        style={{
                          ...FONTS.overdue_sub3_pop,
                          color: COLORS.blue,
                        }}
                      >
                        Home
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3
                    className=" mb-3"
                    style={{
                      ...FONTS.page_heading2,
                      color: COLORS.black,
                    }}
                  >
                    Member Information
                  </h3>
                  <div className="bg-gray-100 rounded-lg p-4 grid grid-cols-2 gap-y-4 gap-x-6 sm:gap-x-10 text-xs">
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Member ID
                      </p>
                      <p
                        style={{
                          ...FONTS.page_heading2,
                          color: COLORS.black,
                        }}
                      >
                        2026001
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Name
                      </p>
                      <p
                        style={{
                          ...FONTS.page_heading2,
                          color: COLORS.black,
                        }}
                      >
                        Arun Kumar
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Email
                      </p>
                      <p
                        style={{
                          ...FONTS.page_heading2,
                          color: COLORS.black,
                        }}
                      >
                        arun@gmail.com
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Phone
                      </p>
                      <p
                        style={{
                          ...FONTS.page_heading2,
                          color: COLORS.black,
                        }}
                      >
                        +91-9876543210
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Member Since
                      </p>
                      <p
                        style={{
                          ...FONTS.requestbutton,
                          color: COLORS.black,
                        }}
                      >
                        15 Jun 2026
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <h3
                    className=" mb-3"
                    style={{
                      ...FONTS.section_column1,
                      color: COLORS.gray3,
                    }}
                  >
                    Damage Book Bill Details
                  </h3>
                  <div className="bg-[#EDF0F5] p-4 text-xs space-y-3  rounded-lg">
                    <div className="flex justify-between px-3 py-3   border-b border-b-[#90A1B9]">
                      <span
                        style={{
                          ...FONTS.overdue_sub3,
                          color: COLORS.gray3,
                        }}
                      >
                        Reason
                      </span>
                      <span
                        className=" "
                        style={{
                          ...FONTS.pop_lasthead,
                          color: COLORS.black1,
                        }}
                      >
                        Damaged
                      </span>
                    </div>
                    <div className="flex justify-between px-3 py-3  border-b border-b-[#90A1B9]">
                      <span
                        style={{
                          ...FONTS.overdue_sub3,
                          color: COLORS.gray3,
                        }}
                      >
                        Book Amount :
                      </span>
                      <span
                        style={{
                          ...FONTS.requestbutton,
                          color: COLORS.red,
                        }}
                      >
                        ₹500
                      </span>
                    </div>
                    <div className="flex justify-between px-3 py-3  border-b border-b-[#90A1B9]">
                      <span
                        style={{
                          ...FONTS.overdue_sub3,
                          color: COLORS.gray3,
                        }}
                      >
                        Fine Amount :
                      </span>
                      <span
                        className="text-red-600"
                        style={{
                          ...FONTS.requestbutton,
                          color: COLORS.red,
                        }}
                      >
                        ₹40
                      </span>
                    </div>
                    <div
                      className="flex justify-between px-3 py-3 border-b border-b-[#90A1B9]"
                      style={{
                        ...FONTS.overdue_sub3,
                        color: COLORS.gray3,
                      }}
                    >
                      <span>Total Amount :</span>
                      <span
                        className="text-red-600"
                        style={{
                          ...FONTS.requestbutton,
                          color: COLORS.red,
                        }}
                      >
                        ₹540
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-between px-6 py-4 bg-white   border border-[#99A1AF] shrink-0">
                <button
                  onClick={() => setShowConfirmPopup(false)}
                  className="px-8 py-2 text-xs rounded-md bg-gray-100 shadow-sm"
                  style={{
                    ...FONTS.close,
                    color: COLORS.close,
                  }}
                >
                  Back
                </button>
                <button
                  className="px-6 py-2 text-xs bg-red-500 text-white rounded-md"
                  style={{
                    ...FONTS.requestbutton,

                    background: BACKGROUND.bg_proceed_yellow,
                  }}
                >
                  Confirm & Submit
                </button>
              </div>
            </div>
          </div>
        )}

        {showDamagePopup && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
            <div className="bg-white w-full max-w-2xl rounded-lg shadow-xl flex flex-col max-h-[90vh]">
              <div
                className="flex items-center justify-between px-5 py-3 bg-linear-to-r from-[#EEFBF5] to-[#DEEDFD]
 shrink-0"
              >
                <div
                  className="flex items-center gap-2 "
                  style={{
                    ...FONTS.page_heading,
                    color: COLORS.black1,
                  }}
                >
                  <img src={bluebook} className="w-4 h-4" alt="" />
                  Book Details
                </div>
                <button
                  onClick={() => setShowDamagePopup(false)}
                  className="w-8 h-8 flex items-center justify-center"
                  aria-label="Close"
                >
                  <img src={close} alt="close" className="w-4 h-4" />
                </button>
              </div>

              <div className="px-6 py-5 space-y-4 text-sm overflow-y-auto">
                <div>
                  <h2
                    className="text-base font-semibold text-gray-900"
                    style={{
                      ...FONTS.overdue,
                      color: COLORS.black1,
                    }}
                  >
                    You Don't Know JS
                  </h2>
                  <p
                    className="text-xs text-gray-500 mt-1"
                    style={{
                      ...FONTS.overdue_sub1,
                      color: COLORS.black1,
                    }}
                  >
                    by Kyle Simpson
                  </p>
                </div>
                <div className="border border-red-300 bg-red-50 rounded-md p-3 text-xs text-red-600">
                  <div className="flex items-start gap-2">
                    <img src={warningicon} className="w-4 h-4 mt-0.5" alt="" />
                    <div>
                      <p
                        className="font-medium"
                        style={{
                          ...FONTS.overdue_sub3,
                          color: COLORS.alertoverdue_popup,
                        }}
                      >
                        This book is overdue!
                      </p>
                      <p
                        className="mt-1"
                        style={{
                          ...FONTS.overdue_sub3,
                          color: COLORS.alertoverduesub_popup,
                        }}
                      >
                        Overdue by 11 days. Current Fine: ₹55 (₹5 per day)
                      </p>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-y-4 gap-x-6 sm:gap-x-8 text-xs">
                  <div>
                    <p
                      className="text-gray-400"
                      style={{
                        ...FONTS.section_column1,
                        color: COLORS.gray,
                      }}
                    >
                      Issue ID
                    </p>
                    <p
                      className="mt-1"
                      style={{
                        ...FONTS.overdue_sub3,
                        color: COLORS.black1,
                      }}
                    >
                      ISS-082
                    </p>
                  </div>
                  <div>
                    <p
                      style={{
                        ...FONTS.section_column1,
                        color: COLORS.gray,
                      }}
                    >
                      Issue Date
                    </p>
                    <p
                      className="mt-1"
                      style={{
                        ...FONTS.overdue_sub3,
                        color: COLORS.black1,
                      }}
                    >
                      2023-12-28
                    </p>
                  </div>
                  <div>
                    <p
                      style={{
                        ...FONTS.section_column1,
                        color: COLORS.gray,
                      }}
                    >
                      ISBN
                    </p>
                    <p
                      className="mt-1"
                      style={{
                        ...FONTS.overdue_sub3,
                        color: COLORS.black1,
                      }}
                    >
                      978-1491904244
                    </p>
                  </div>
                  <div>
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
                  <div>
                    <p
                      style={{
                        ...FONTS.section_column1,
                        color: COLORS.gray,
                      }}
                    >
                      Category
                    </p>
                    <p
                      className="mt-1"
                      style={{
                        ...FONTS.overdue_sub3,
                        color: COLORS.black1,
                      }}
                    >
                      {" "}
                      Programming
                    </p>
                  </div>
                  <div>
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
                  <div>
                    <p
                      style={{
                        ...FONTS.section_column1,
                        color: COLORS.gray,
                      }}
                    >
                      Rack Location
                    </p>
                    <p
                      className="mt-1"
                      style={{
                        ...FONTS.overdue_sub3,
                        color: COLORS.black1,
                      }}
                    >
                      B-15
                    </p>
                  </div>
                  <div>
                    <p
                      style={{
                        ...FONTS.section_column1,
                        color: COLORS.gray,
                      }}
                    >
                      Issue Type
                    </p>
                    <p
                      className="mt-1  bg-[#DBEAFE] w-10 h-5 text-center"
                      style={{
                        color: COLORS.blue,
                      }}
                    >
                      Home
                    </p>
                  </div>
                  <div>
                    <p
                      style={{
                        ...FONTS.section_column1,
                        color: COLORS.gray,
                      }}
                    >
                      Fine Amount
                    </p>
                    <p
                      className="mt-1"
                      style={{
                        ...FONTS.requestbutton,
                        color: COLORS.red,
                      }}
                    >
                      ₹55
                    </p>
                  </div>
                  <div>
                    <p
                      style={{
                        ...FONTS.section_column1,
                        color: COLORS.gray,
                      }}
                    >
                      Status
                    </p>
                    <p className="mt-1 text-red-600">Overdue</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                  <div
                    className="border border-[#E7000B]
 rounded-md p-3 text-xs bg-white"
                  >
                    <div
                      className="flex items-center gap-2 "
                      style={{
                        ...FONTS.Know_js,
                      }}
                    >
                      <img src={warningicon} className="w-4 h-4" alt="" />
                      Lost
                    </div>
                    <p
                      className=" mt-2"
                      style={{
                        ...FONTS.overdue_sub3,
                      }}
                    >
                      Book has been lost or reported as theft
                    </p>
                  </div>
                  <div
                    className="border border-[#F0B100]
           rounded-md p-3 text-xs  shadow-[inset_0px_0px_14px_0px_#F0B100]
        bg-white"
                  >
                    <div
                      className="flex items-center gap-2 "
                      style={{
                        ...FONTS.Know_js,
                      }}
                    >
                      <img src={damage} className="w-4 h-4" alt="" />
                      DAMAGED
                    </div>
                    <p
                      className=" mt-2"
                      style={{
                        ...FONTS.overdue_sub3,
                      }}
                    >
                      Book requires maintenance or repair
                    </p>
                  </div>
                </div>

                <div className="mt-3">
                  <h3
                    className=" mb-2"
                    style={{
                      ...FONTS.pop_lasthead,
                    }}
                  >
                    Damage Details
                  </h3>

                  <div className="bg-gray-100 rounded-md p-3 text-xs">
                    <p
                      className="flex justify-between"
                      style={{
                        ...FONTS.section_column1,
                      }}
                    >
                      <span>Lost Amount (₹) :</span>
                      <span>₹200</span>
                    </p>
                    <p className="flex justify-between mt-1">
                      <span>Fine Amount (₹) :</span>
                      <span>₹100</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 px-6 py-4 bg-white shrink-0">
                <button
                  onClick={() => setShowDamagePopup(false)}
                  className="px-9 py-2  rounded-md  border border-[#99A1AF]
"
                  style={{
                    ...FONTS.close,
                    color: COLORS.close,
                  }}
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setShowDamagePopup(false);
                    setShowConfirmPopup(true);
                  }}
                  className="px-8 py-2 text-xs  rounded-md"
                  style={{
                    ...FONTS.requestbutton,
                    color: COLORS.white,
                    background: BACKGROUND.bg_red,
                  }}
                >
                  Processed
                </button>
              </div>
            </div>
          </div>
        )}

        {showConfirmLost && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
            <div
              className="bg-white w-full max-w-2xl rounded-lg border-b border-b-[#99A1AF]
 flex flex-col max-h-[90vh]"
            >
              <div className="flex items-center justify-between px-5 py-3 bg-[#EDF0F5] shrink-0">
                <h2
                  className=""
                  style={{
                    ...FONTS.page_heading,
                    color: COLORS.black,
                    background: BACKGROUND.bg_white,
                  }}
                >
                  Confirm Not Returned Status
                </h2>
                <button
                  onClick={() => setShowConfirmLost(false)}
                  className="p-1"
                >
                  <img src={close} className="w-4 h-4" alt="" />
                </button>
              </div>
              <div className="overflow-y-auto px-6 py-5 space-y-6 text-sm">
                <div>
                  <h3
                    className="font-semibold text-gray-800 mb-3"
                    style={{
                      ...FONTS.page_heading2,
                      color: COLORS.black,
                    }}
                  >
                    Book Details
                  </h3>
                  <div className="bg-gray-100 rounded-lg p-4 grid grid-cols-2 gap-y-4 gap-x-6 sm:gap-x-10 text-xs">
                    <div>
                      <p
                        className="text-gray-400"
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Issue ID
                      </p>
                      <p
                        style={{
                          ...FONTS.overdue_sub3_pop,
                          color: COLORS.black1,
                        }}
                      >
                        ISS-082
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Issue Date
                      </p>
                      <p
                        style={{
                          ...FONTS.overdue_sub3_pop,
                          color: COLORS.black1,
                        }}
                      >
                        2023-12-28
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        ISBN
                      </p>
                      <p
                        style={{
                          ...FONTS.overdue_sub3_pop,
                          color: COLORS.black1,
                        }}
                      >
                        978-1491904244
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Due Date
                      </p>
                      <p
                        style={{
                          ...FONTS.overdue_sub3_pop,
                          color: COLORS.red,
                        }}
                      >
                        2024-01-18
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Category
                      </p>
                      <p
                        style={{
                          ...FONTS.overdue_sub3_pop,
                          color: COLORS.black1,
                        }}
                      >
                        Programming
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Overdue by
                      </p>
                      <p
                        style={{
                          ...FONTS.overdue_sub3_pop,
                          color: COLORS.red,
                        }}
                      >
                        11 days
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Rack Location
                      </p>
                      <p
                        style={{
                          ...FONTS.overdue_sub3_pop,
                          color: COLORS.black1,
                        }}
                      >
                        B-15
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Issue Type
                      </p>
                      <span
                        className=" px-2 py-0.5 rounded-full text-xs inline-block w-fit"
                        style={{
                          ...FONTS.overdue_sub3_pop,
                          color: COLORS.blue,
                          background: BACKGROUND.bg_home,
                        }}
                      >
                        Home
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3
                    className=" mb-3"
                    style={{
                      ...FONTS.page_heading2,
                      color: COLORS.black,
                    }}
                  >
                    Member Information
                  </h3>
                  <div className="bg-gray-100 rounded-lg p-4 grid grid-cols-2 gap-y-4 gap-x-6 sm:gap-x-10 text-xs">
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Member ID
                      </p>
                      <p
                        style={{
                          ...FONTS.page_heading2,
                          color: COLORS.black,
                        }}
                      >
                        2026001
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Name
                      </p>
                      <p
                        style={{
                          ...FONTS.page_heading2,
                          color: COLORS.black,
                        }}
                      >
                        Arun Kumar
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Email
                      </p>
                      <p
                        style={{
                          ...FONTS.page_heading2,
                          color: COLORS.black,
                        }}
                      >
                        arun@gmail.com
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Phone
                      </p>
                      <p
                        style={{
                          ...FONTS.page_heading2,
                          color: COLORS.black,
                        }}
                      >
                        +91-9876543210
                      </p>
                    </div>
                    <div>
                      <p
                        style={{
                          ...FONTS.section_column1,
                          color: COLORS.gray3,
                        }}
                      >
                        Member Since
                      </p>
                      <p
                        style={{
                          ...FONTS.requestbutton,
                          color: COLORS.black,
                        }}
                      >
                        15 Jun 2026
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <h3
                    className=" mb-3"
                    style={{
                      ...FONTS.section_column1,
                      color: COLORS.gray3,
                    }}
                  >
                    Damage Book Bill Details
                  </h3>
                  <div className="bg-[#EDF0F5] p-4 text-xs space-y-3  rounded-lg">
                    <div className="flex justify-between px-3 py-3   border-b border-b-[#90A1B9]">
                      <span
                        style={{
                          ...FONTS.overdue_sub3,
                          color: COLORS.gray3,
                        }}
                      >
                        Reason
                      </span>
                      <span
                        className=" "
                        style={{
                          ...FONTS.pop_lasthead,
                          color: COLORS.black1,
                        }}
                      >
                        Damaged
                      </span>
                    </div>
                    <div className="flex justify-between px-3 py-3  border-b border-b-[#90A1B9]">
                      <span
                        style={{
                          ...FONTS.overdue_sub3,
                          color: COLORS.gray3,
                        }}
                      >
                        Book Amount :
                      </span>
                      <span
                        style={{
                          ...FONTS.requestbutton,
                          color: COLORS.red,
                        }}
                      >
                        ₹500
                      </span>
                    </div>
                    <div className="flex justify-between px-3 py-3  border-b border-b-[#90A1B9]">
                      <span
                        style={{
                          ...FONTS.overdue_sub3,
                          color: COLORS.gray3,
                        }}
                      >
                        Fine Amount :
                      </span>
                      <span
                        className="text-red-600"
                        style={{
                          ...FONTS.requestbutton,
                          color: COLORS.red,
                        }}
                      >
                        ₹40
                      </span>
                    </div>
                    <div
                      className="flex justify-between px-3 py-3 border-b border-b-[#90A1B9]"
                      style={{
                        ...FONTS.overdue_sub3,
                        color: COLORS.gray3,
                      }}
                    >
                      <span>Total Amount :</span>
                      <span
                        className="text-red-600"
                        style={{
                          ...FONTS.requestbutton,
                          color: COLORS.red,
                        }}
                      >
                        ₹540
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-between px-6 py-4 bg-white   border border-[#99A1AF] shrink-0">
                <button
                  onClick={() => setShowConfirmLost(false)}
                  className="px-8 py-2 text-xs rounded-md bg-gray-100 shadow-sm"
                  style={{
                    ...FONTS.close,
                    color: COLORS.close,
                  }}
                >
                  Back
                </button>
                <button
                  className="px-6 py-2 text-xs bg-red-500 text-white rounded-md"
                  style={{
                    ...FONTS.requestbutton,
                    color: COLORS.close,
                    background: BACKGROUND.bg_proceed_yellow,
                  }}
                >
                  Confirm & Submit
                </button>
              </div>
            </div>
          </div>
        )}

        <div
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between shadow-[inset_0px_0px_4px_0px_#E7000B] rounded-lg px-4 py-2 gap-2 "
          style={{ background: BACKGROUND.bg_pink }}
        >
          <div
            className="flex items-center gap-2  pb-9"
            style={{ ...FONTS.overdue, color: COLORS.black }}
          >
            <img src={warningicon} className="w-7 h-7" alt="" />
            <span style={{ ...FONTS.overdue, color: COLORS.black }}>
              Overdue Books (4)
            </span>
          </div>
          <div className="text-left sm:text-right">
            <p
              className="text-xs "
              style={{ ...FONTS.overdue_side, color: COLORS.gray1 }}
            >
              Total Outstanding Fines
            </p>
            <p
              className=" px-6  py-7"
              style={{ ...FONTS.overdue_number, color: COLORS.red }}
            >
              ₹215
            </p>
          </div>
        </div>

        {/* card1 */}
        <div
          className="  shadow-[inset_0px_0px_4px_0px_#E7000B] rounded-lg p-4 space-y-3"
          style={{ background: BACKGROUND.bg_litepink }}
        >
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3
                  className="text-sm font-semibold text-gray-900"
                  style={{ ...FONTS.Know_js, color: COLORS.black1 }}
                >
                  You Don't Know JS
                </h3>
                <span
                  className="text-xs  px-2 py-0.5 rounded-full  border border-[#FFD0D2]"
                  style={{
                    ...FONTS.overdue_btn,
                    color: COLORS.brown,
                  }}
                >
                  OVERDUE
                </span>
                <span
                  className="text-xs  px-2 py-0.5 rounded-full"
                  style={{
                    ...FONTS.overdue_btn,
                    color: COLORS.white,
                    background: BACKGROUND.bg_red,
                  }}
                >
                  11 days late
                </span>
              </div>
              <p
                className="text-xs  mt-1"
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.information_subhead,
                }}
              >
                by Kyle Simpson
              </p>
            </div>
            <div className="flex flex-row sm:flex-col gap-2 ml-0 sm:ml-auto">
              <button
                className=" text-xs px-3 py-1.5 rounded-md"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.white,
                  background: BACKGROUND.bg_red,
                }}
              >
                Pay Fine ₹55
              </button>
              <button
                onClick={() => setShowDamagePopup(true)}
                className=" text-xs px-3 py-1.5   shadow-[inset_0_0_7px_rgba(0,0,0,0.35)]  rounded-md  sm:mt-2 mt-0"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.quickaction_view,
                  background: BACKGROUND.bg_white,
                }}
              >
                View Details
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs ">
            <div className="space-y-3">
              <p
                className=""
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.gray,
                }}
              >
                Issue ID
              </p>
              <p
                className=""
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.black1,
                }}
              >
                ISS-082
              </p>
            </div>
            <div className="space-y-3">
              <p
                className=""
                style={{
                  ...FONTS.cardsub_heading,
                  color: COLORS.gray,
                }}
              >
                Due Date
              </p>
              <p
                className=""
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.red,
                }}
              >
                2024-01-18
              </p>
            </div>
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.cardsub_heading,
                  color: COLORS.gray,
                }}
              >
                Overdue By
              </p>
              <p
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.red,
                }}
              >
                11 days
              </p>
            </div>
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.cardsub_heading,
                  color: COLORS.gray,
                }}
              >
                Fine (₹5/day)
              </p>
              <p
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.red,
                }}
              >
                ₹55
              </p>
            </div>
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.cardsub_heading,
                  color: COLORS.gray,
                }}
              >
                Rack Location
              </p>
              <p
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.red,
                }}
              >
                B-15
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-red-100 px-3 py-2 rounded-md">
            <img src={alerticon} className="w-4 h-4" alt="" />
            <p
              style={{
                ...FONTS.overdue_sub3,
                color: COLORS.f_calculation,
                background: BACKGROUND.bg_litepink1,
              }}
            >
              Fine calculation: ₹5 × 11 days = ₹55
            </p>
          </div>
        </div>

        {/* card2 */}
        <div
          className="  shadow-[inset_0px_0px_4px_0px_#E7000B] rounded-lg p-4 space-y-3"
          style={{ background: BACKGROUND.bg_litepink }}
        >
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3
                  className="text-sm font-semibold "
                  style={{ ...FONTS.Know_js, color: COLORS.black1 }}
                >
                  You Don't Know JS
                </h3>
                <span
                  className="  px-2 py-0.5 rounded-full  border border-[#FFD0D2]"
                  style={{
                    ...FONTS.overdue_btn,
                    color: COLORS.brown,
                  }}
                >
                  OVERDUE
                </span>
                <span
                  className="text-xs   px-2 py-0.5 rounded-full"
                  style={{
                    ...FONTS.overdue_btn,
                    color: COLORS.white,
                    background: BACKGROUND.bg_red,
                  }}
                >
                  11 days late
                </span>
              </div>
              <p
                className="text-xs  mt-1"
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.information_subhead,
                }}
              >
                by Kyle Simpson
              </p>
            </div>
            <div className="flex flex-row sm:flex-col gap-2 ml-0 sm:ml-auto">
              <button
                className=" text-xs px-3 py-1.5 rounded-md"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.white,
                  background: BACKGROUND.bg_red,
                }}
              >
                Pay Fine ₹55
              </button>
              <button
                onClick={() => setShowDamagePopup(true)}
                className=" text-xs px-3 py-1.5   shadow-[inset_0_0_7px_rgba(0,0,0,0.35)]  rounded-md  sm:mt-2 mt-0"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.quickaction_view,
                  background: BACKGROUND.bg_white,
                }}
              >
                View Details
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs ">
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.gray,
                }}
              >
                Issue ID
              </p>
              <p
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.black1,
                }}
              >
                ISS-082
              </p>
            </div>
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.cardsub_heading,
                  color: COLORS.gray,
                }}
              >
                Due Date
              </p>
              <p
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.red,
                }}
              >
                2024-01-18
              </p>
            </div>
            <div className="space-y-3">
              <p
                className=""
                style={{
                  ...FONTS.cardsub_heading,
                  color: COLORS.gray,
                }}
              >
                Overdue By
              </p>
              <p
                className=""
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.red,
                }}
              >
                11 days
              </p>
            </div>
            <div className="space-y-3">
              <p
                className=""
                style={{
                  ...FONTS.cardsub_heading,
                  color: COLORS.gray,
                }}
              >
                Fine (₹5/day)
              </p>
              <p
                className=""
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.red,
                }}
              >
                ₹55
              </p>
            </div>
            <div className="space-y-3">
              <p
                className=""
                style={{
                  ...FONTS.cardsub_heading,
                  color: COLORS.gray,
                }}
              >
                Rack Location
              </p>
              <p
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.red,
                }}
              >
                B-15
              </p>
            </div>
          </div>
          <div
            className="flex items-center gap-2  px-3 py-2 rounded-md"
            style={{
              background: BACKGROUND.bg_litepink1,
            }}
          >
            <img src={alerticon} className="w-4 h-4" alt="" />
            <p
              className="text-xs "
              style={{
                ...FONTS.overdue_sub3,
                color: COLORS.f_calculation,
                background: BACKGROUND.bg_litepink1,
              }}
            >
              Fine calculation: ₹5 × 11 days = ₹55
            </p>
          </div>
        </div>

        <div
          className="mt-6  shadow-[inset_0px_0px_4px_0px_#F8E41E]
 rounded-lg p-5 text-xs"
          style={{
            background: BACKGROUND.bg_lightyellow,
          }}
        >
          <div
            className="flex items-center gap-2 "
            style={{
              ...FONTS.section_column2,
              color: COLORS.f_policy,
            }}
          >
            <img src={finealert} className="w-4 h-4" alt="" />
            Fine Payment Policy
          </div>
          <p
            className=" mt-1"
            style={{
              ...FONTS.overdue_sub3,
              color: COLORS.f_policy_sub,
            }}
          >
            Overdue fines are calculated at ₹5 per day. Please return books on
            time to avoid fines.
          </p>
        </div>
      </div>

      <div
        className=" rounded-xl shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)] p-4 space-y-4"
        style={{
          background: BACKGROUND.bg_white,
        }}
      >
        <div
          className="flex flex-wrap items-center justify-between  px-3 py-2 rounded-lg"
          style={{
            background: BACKGROUND.bg_lightpurple,
          }}
        >
          <div
            className="flex items-center gap-2  font-semibold text-sm"
            style={{
              ...FONTS.sub_head,
              color: COLORS.black1,
            }}
          >
            <img src={send1} className="w-4 h-4" alt="" />
            Recent Requests
          </div>
          <button
            className="flex items-center gap-2 ext-xs font-medium"
            style={{
              ...FONTS.cardheading,
              color: COLORS.purple,
            }}
          >
            <img src={viewall} className="w-4 h-4" alt="" />
            View All
            <img src={arrow} className="w-4 h-4" alt="" />
          </button>
        </div>

        {requests.map((item, index) => (
          <div
            key={index}
            className="flex flex-wrap items-center justify-between  rounded-lg px-4 py-3 gap-3"
            style={{
              background: BACKGROUND.bg_litegray,
            }}
          >
            <div className="min-w-35  ">
              <h3
                style={{
                  ...FONTS.browseBooks_cardhead,
                  color: COLORS.black1,
                }}
              >
                {item.title}
              </h3>
              <p
                className=""
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.sub_head,
                }}
              >
                {item.author}
              </p>
            </div>
            <div
              className="  text-center  space-y-3"
              style={{
                ...FONTS.section_column1,
                color: COLORS.gray,
              }}
            >
              <p className="">Request ID</p>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.black1,
                }}
              >
                {item.requestId}
              </p>
            </div>
            <div
              className=" text-center  space-y-3"
              style={{
                ...FONTS.section_column1,
                color: COLORS.gray,
              }}
            >
              <p className=" space-y-3">Date</p>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.black1,
                }}
              >
                {item.date}
              </p>
            </div>
            <div className="flex gap-2 ml-auto sm:ml-0">
              <span
                className={`text-[14px] px-2 py-0.5 rounded-full font-normal ${item.status === "Pending" ? "bg-[#FEF9C2] text-[#894B00]" : "bg-[#CBF9DD] text-[#00A63E]"}`}
              >
                {item.status}
              </span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-medium ${item.priority === "High" ? "bg-[#FFD1D3] text-[#E7000B]" : "bg-[#DBEAFE] text-[#3F27FC]"}`}
                style={{
                  ...FONTS.section_column1,
                }}
              >
                {item.priority}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div
        className=" rounded-xl p-4 shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)]"
        style={{
          background: BACKGROUND.bg_white,
        }}
      >
        <div
          className="flex flex-wrap items-center justify-between mb-4 px-4 py-2 rounded-lg"
          style={{
            background: BACKGROUND.bg_lightpurple,
          }}
        >
          <div
            className="flex items-center gap-2  "
            style={{
              ...FONTS.sub_head,
              color: COLORS.black1,
            }}
          >
            <img src={bluebook} className="w-5 h-5" alt="" />
            Currently Borrowed Books
          </div>
          <button
            className="flex items-center gap-3 "
            style={{
              ...FONTS.cardheading,
              color: COLORS.purple,
            }}
          >
            View All
            <img src={arrow2} className="w-4 h-4 " alt="" />
          </button>
        </div>

        <div className="space-y-2   ">
          {books.map((book, index) => {
            const isOverdue = book.status === "Overdue";

            return (
              <div
                key={index}
                className={`rounded-lg px-3 py-1 text-sm ${
                  isOverdue
                    ? "bg-[#FEF2F2] border border-red-200"
                    : "bg-[#F9FAFB] border border-gray-200"
                }`}
                style={
                  isOverdue
                    ? { boxShadow: "inset 0px 0px 4px 0px #E7000B" }
                    : {}
                }
              >
                <div className="flex flex-wrap items-start justify-between gap-2   translate-y-5">
                  <div className="mt-10 ">
                    <h3
                      className={`font-semibold   ${
                        isOverdue ? "text-red-600" : ""
                      }`}
                      style={{
                        ...FONTS.browseBooks_cardhead,
                        color: COLORS.black1,
                      }}
                    >
                      {book.title}
                    </h3>

                    <p
                      className=" "
                      style={{
                        ...FONTS.section_column2,
                        color: COLORS.sub_head,
                      }}
                    >
                      by {book.author}
                    </p>
                  </div>
                  <div className="flex items-center gap-2  translate-y-15 ">
                    <span
                      className={`text-[14px] font-normal px-2   py-0.5 rounded-full ${
                        book.location === "Home"
                          ? "bg-[#DBEAFE] text-[#3F27FC]"
                          : "bg-[#FFD1D3] text-[#E7000B]"
                      }`}
                    >
                      {book.location}
                    </span>
                    <span
                      className={`text-[14px] font-normal px-2 py-0.5 rounded-full ${
                        isOverdue
                          ? "bg-[#FFD1D3] text-[#E7000B]"
                          : "bg-[#CBF9DD] text-[#00A63E]"
                      }`}
                    >
                      {book.status}
                    </span>
                  </div>
                </div>

                <div
                  className="grid grid-cols-2 sm:grid-cols-5 gap-x-1 ml-60  pb-4  gap-y-3 -translate-y-6.25 "
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray,
                  }}
                >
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
                        ...FONTS.section_column2,
                        color: COLORS.black1,
                      }}
                    >
                      {book.issueId}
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
                      {book.issueDate}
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
                        color:
                          book.title === "You donot know JS"
                            ? "#101828"
                            : COLORS.red,
                      }}
                    >
                      {book.dueDate}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <p
                      style={{
                        ...FONTS.section_column1,
                        color: COLORS.gray,
                      }}
                    >
                      Fine
                    </p>
                    {book.fine ? (
                      <p
                        style={{
                          ...FONTS.section_column2,
                          color: COLORS.red,
                        }}
                      >
                        {book.fine}
                      </p>
                    ) : (
                      <p className="text-transparent select-none">—</p>
                    )}
                  </div>

                  <div className="space-y-3">
                    <p
                      style={{
                        ...FONTS.section_column1,
                        color: COLORS.gray,
                      }}
                    >
                      Rack
                    </p>
                    <p
                      style={{
                        ...FONTS.section_column2,
                        color: COLORS.black1,
                      }}
                    >
                      {book.rack}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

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
                className={` ${item.text}`}
                style={{
                  ...FONTS.value,
                }}
              >
                {item.value}
              </p>
              <p
                className={` ${item.subText}`}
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
};

export default DashboardTop;
