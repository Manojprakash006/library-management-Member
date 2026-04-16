import booksIcon from "../assets/bookcard.png";
import pendingIcon from "../assets/clockcard.png";
import reserveIcon from "../assets/calendorcard.png";
import overdueIcon from "../assets/notcard.png";
import fineIcon from "../assets/dollrcard.png";

import mail from "../assets/mail.png";

import bookcard from "../assets/bookcard.png";
import request from "../assets/request.png";
import clockcard from "../assets/clockcard.png";
import whitestar from "../assets/whitestar.png";

import profile2 from "../assets/profile2.png";
import profile from "../assets/profile.png";
import profile1 from "../assets/profile1.png";
import member from "../assets/member.png";
import emailIcon from "../assets/emailIcon.png";
import phoneIcon from "../assets/phoneIcon.png"
import location from "../assets/location.png";
import alerticon1 from "../assets/alerticon1.png";
import viewall from "../assets/viewall.png";
import calender from "../assets/calender.png";
import book from "../assets/book.png";
import whitedoller from "../assets/whitedoller.png";
import whitemember from "../assets/whitemember.png";
import whitetick from "../assets/whitetick.png";
import member1 from "../assets/member1.png";
import send from "../assets/send.png";
import progress from "../assets/progress.png";
import { FONTS, COLORS, BACKGROUND } from "../UiConstants";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { useEffect, useMemo } from "react";
import { fetchFooterStats } from "../features/member/thunks/memberThunk";
import { useNavigate } from "react-router-dom";

const ProfileDashboard = () => {


  const dispatch = useAppDispatch();

  const { name, email, memberSince, phone, address, memberId, booksRead, memId, paidFines, fineHistory } = useAppSelector(
    (state) => state.member.footerStats);

  const { dashboardStats } = useAppSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchFooterStats());
  }, [dispatch]);

  const formattedDate = memberSince ? new Date(memberSince).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  }) : "--";

  const memberYear = memberSince ? new Date(memberSince).toLocaleDateString("en-us", { year: "numeric" }) : "--";

  const goal = 20;
  const progressPercentage = (booksRead / goal) * 100;
  const remainingBooks = goal - booksRead;
  const isCompletedGoal = booksRead >= goal;

  const getInitials = (name: string) => {
    if (!name) return "";

    const words = name.trim().split(" ");

    if (words.length === 1) {
      return words[0][0].toUpperCase();
    }

    return words[0][0].toUpperCase() + words[1][0].toUpperCase();
  };

  const navigate = useNavigate();

  const browseBookAccess = () => {
    navigate("/books");
  }

  const historyAccess = () => {
    navigate("/history");
  }

  const myRequestAccess = () => {
    navigate("/requests");
  }

  const statsData = useMemo(() => [
    {
      id: 1,
      title: "Currently Reading",
      value: dashboardStats.issuedBooks,
      icon: bookcard,
      gradient: "bg-gradient-to-br from-[#2B7FFF] to-[#155DFC]",
    },
    {
      id: 2,
      title: "Books Completed",
      value: booksRead,
      icon: request,
      gradient: "bg-gradient-to-br from-[#00C950] to-[#009966]",
    },
    {
      id: 3,
      title: "Pending Requests",
      value: dashboardStats.pendingRequests,
      icon: clockcard,
      gradient: "bg-gradient-to-br from-[#FF6900] to-[#F54900]",
    },
    {
      id: 4,
      title: "Total Fines Paid",
      value: `₹${paidFines || 0}`,
      icon: whitedoller,
      gradient: "bg-gradient-to-br from-[#FF3B30] to-[#C40000]",
    },
  ], [dashboardStats.issuedBooks, booksRead, dashboardStats.pendingRequests, paidFines]);

  const badges = useMemo(() => [
    {
      id: 1,
      title: "Bookworm",
      subtitle: "10+ books",
      icon: book,
      gradient: "bg-gradient-to-br from-[#FDC700] to-[#FF6900]",
      active: true,
    },
    {
      id: 2,
      title: "On Fire",
      subtitle: "30 day streak",
      icon: request,
      gradient: "bg-gradient-to-br from-[#51A2FF] to-[#155DFC]",
      active: true,
    },
    {
      id: 3,
      title: "Reviewer",
      subtitle: "5+ reviews",
      icon: whitestar,
      gradient: "bg-gradient-to-br from-[#C27AFF] to-[#9810FA]",
      active: true,
    },
    {
      id: 4,
      title: "Early Bird",
      subtitle: "No overdue",
      icon: whitetick,
      gradient: "bg-gradient-to-br from-[#C27AFF] to-[#9810FA]",
      active: true,
    },
    {
      id: 5,
      title: "Scholar",
      subtitle: "Locked",
      icon: whitemember,
      active: false,
    },
    {
      id: 6,
      title: "Contributor",
      subtitle: "Locked",
      icon: whitedoller,
      active: false,
    },
  ], []);

  const stats = useMemo(() => [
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
  ], []);

  return (
    <div className="space-y-8 px-4 sm:px-6 lg:px-0 ">

      <div className="relative rounded-xl shadow-md overflow-hidden">
        <div
          className=" h-28 px-6 flex items-end pb-6"
          style={{
            background: BACKGROUND.main_bg,
          }}
        >
          <h2
            className=" sm:text-2xl lg:text-3xl font-semibold  ml-0 sm:ml-32"
            style={{
              ...FONTS.maincontent,
              color: COLORS.white,
            }}
          >
            {name}
          </h2>
        </div>

        <div className="bg-white px-6 pt-16 pb-6 relative">
          <div className="absolute -top-14 left-6">
            <div className="relative">
              <div
                className="w-24 h-24 rounded-2xl  flex items-center justify-center  text-2xl font-bold shadow-lg border-[3.52px] border-white"
                style={{
                  ...FONTS.maincontent_sub,
                  color: COLORS.white,
                  background: BACKGROUND.main_bg,
                }}
              >
                {getInitials(name)}
              </div>

              <div className="absolute -bottom-1 -right-1 bg-green-500 w-8 h-8 rounded-full flex items-center justify-center border-2 border-white">
                <img src={whitetick} className="w-5 h-5" />
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4   ml-28 sm:ml-32">
            <div className="relative z-10 flex items-center gap-2 mt-2 sm:-mt-18">
              <img src={mail} className="w-4 h-4" />

              <p
                className="sm:text-base break-all leading-none"
                style={{
                  ...FONTS.overdue_sub3_pop,
                  color: COLORS.black2,
                }}
              >
                {email}
              </p>
            </div>

            <span
              className="text-xs px-4 py-1 rounded-full font-medium mt-2 sm:-mt-20 w-fit"
              style={{
                ...FONTS.overdue_sub3,
                color: COLORS.green,
                background: BACKGROUND.bg_lightgreen4,
              }}
            >
              Active Since {formattedDate}
            </span>
          </div>
        </div>
      </div>


      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsData.map((item) => (
          <div
            key={item.id}
            className={`bg-linear-to-r ${item.gradient} rounded-2xl p-6  shadow-lg flex justify-between items-center`}
            style={{
              color: COLORS.white,
            }}
          >
            <div>
              <img src={item.icon} className="w-6 h-6 mb-3" />
              <p
                className=" opacity-90"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.white,
                }}
              >
                {item.title}
              </p>
            </div>
            <p
              className="text-3xl font-bold"
              style={{
                ...FONTS.maincontent,
                color: COLORS.white,
              }}
            >
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-[0px_0px_7px_-2px_#00000040]">
          <div
            className="flex justify-between items-center px-6 py-4  rounded-t-2xl"
            style={{
              background: BACKGROUND.main_bgheading,
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className=" p-2 rounded-lg"
                style={{
                  background: BACKGROUND.primaryGradient,
                }}
              >
                <img src={profile2} className="w-5 h-5" />
              </div>
              <div>
                <h3
                  style={{
                    ...FONTS.sub_head,
                    color: COLORS.black1,
                  }}
                >
                  Personal Information
                </h3>
                <p
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.black2,
                  }}
                >
                  View and manage your profile details
                </p>
              </div>
            </div>

            <button
              className="  text-xs px-4 py-1 rounded-full"
              style={{
                ...FONTS.overdue_sub3,
                color: COLORS.white,
                background: BACKGROUND.bg_purple,
              }}
            >
              Edit
            </button>
          </div>

          <div className="p-6 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div
                className=" border-[1.17px] border-[#BEDBFF] p-5 rounded-xl"
                style={{
                  background: BACKGROUND.BlueSoft,
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <img src={profile1} className="w-7 h-7" />
                  <p
                    style={{
                      ...FONTS.overdue_btn,
                      color: COLORS.blue_text2,
                    }}
                  >
                    FULL NAME
                  </p>
                </div>
                <p
                  style={{
                    ...FONTS.Know_js,
                    color: COLORS.black1,
                  }}
                >
                  {name.toUpperCase()}
                </p>
              </div>

              <div
                className=" border-[1.17px] border-[#E9D4FF] p-5 rounded-xl"
                style={{
                  background: BACKGROUND.purpleSoft,
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <img src={member} className="w-7 h-7" />
                  <p
                    style={{
                      ...FONTS.overdue_btn,
                      color: COLORS.purple,
                    }}
                  >
                    MEMBER ID
                  </p>
                </div>
                <p
                  style={{
                    ...FONTS.Know_js,
                    color: COLORS.black1,
                  }}
                >
                  {memId}
                </p>
              </div>

              <div
                className=" border-[1.17px] border-[#B9F8CF] p-5 rounded-xl"
                style={{
                  background: BACKGROUND.greenSoft,
                }}
              >
                <div className="flex gap-2 items-center">
                  <div className="flex items-center justify-center gap-2 mb-2 bg-[#00A63E] w-8 h-8 rounded">
                    <img src={emailIcon} className="w-4 h-4" />
                  </div>
                  <p
                    style={{
                      ...FONTS.overdue_btn,
                      color: COLORS.green,
                    }}
                  >
                    EMAIL ADDRESS
                  </p>
                </div>
                <p
                  className=" break-all"
                  style={{
                    ...FONTS.overdue_sub3_pop,
                    color: COLORS.black1,
                  }}
                >
                  {email}
                </p>
              </div>

              <div
                className=" border-[1.17px] border-[#FFD6A7] p-5 rounded-xl"
                style={{
                  background: BACKGROUND.orangeSoft,
                }}
              >
                <div className="flex gap-2">
                  <div className="flex items-center justify-center gap-2 mb-2 rounded w-8 h-8 bg-[#F54900]">
                    <img src={phoneIcon} className="w-4 h-4" />
                  </div>
                  <p
                    style={{
                      ...FONTS.overdue_btn,
                      color: COLORS.brown,
                    }}
                  >
                    PHONE NUMBER
                  </p>
                </div>
                <p
                  style={{
                    ...FONTS.overdue_sub3_pop,
                    color: COLORS.black1,
                  }}
                >
                  +91 {phone}
                </p>
              </div>
            </div>

            <div
              className=" border-[1.17px] border-[#C6D2FF] p-5 rounded-xl"
              style={{
                background: BACKGROUND.indigoSoft,
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <img src={location} className="w-7 h-7" />
                <p
                  style={{
                    ...FONTS.cardsub_heading1,
                    color: COLORS.black3,
                  }}
                >
                  ADDRESS
                </p>
              </div>
              <p

                style={{
                  ...FONTS.overdue_sub3_pop,
                  color: COLORS.black1,
                }}
              >
                {address}
              </p>
            </div>

            <div className="bg-[EFF6FF] border-[1.17px] border-[#BEDBFF] p-4 rounded-xl flex items-start gap-3">
              <img src={alerticon1} className="w-5 h-5 mt-1" />
              <div>
                <p
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.blue_text2,
                  }}
                >
                  Keep Your Information Updated
                </p>
                <p
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.blue,
                  }}
                >
                  To update your personal information, click the "Edit" button
                  above.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-2xl shadow-[0px_0px_4px_0px_#00000040] p-6">
            <h3
              className=" mb-4"
              style={{
                ...FONTS.Request,
                color: COLORS.black1,
              }}
            >
              Quick Actions
            </h3>

            <div className="flex flex-col gap-4">
              <div
                className=" p-4 rounded-xl flex items-center gap-3  cursor-pointer"
                style={{
                  background: BACKGROUND.lite_gray,
                }}
                onClick={browseBookAccess}
              >
                <div className="bg-[#DBEAFE] w-10 h-10 rounded-xl flex items-center justify-center">
                  <img src={book} className="w-5 h-5" />
                </div>
                <p
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.black2,
                  }}
                >
                  Browse Books
                </p>
              </div>

              <div
                className=" p-4 rounded-xl flex items-center gap-3 cursor-pointer"
                style={{
                  background: BACKGROUND.lite_gray,
                }}
                onClick={historyAccess}
              >
                <div className="bg-[#F3E8FF] w-10 h-10 rounded-xl flex items-center justify-center">
                  <img src={viewall} className="w-5 h-5" />
                </div>
                <p
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.black2,
                  }}
                >
                  View History
                </p>
              </div>

              <div
                className=" p-4 rounded-xl flex items-center gap-3 cursor-pointer"
                style={{
                  background: BACKGROUND.lite_gray,
                }}
                onClick={myRequestAccess}
              >
                <div className="bg-[#DCFCE7] w-10 h-10 rounded-xl flex items-center justify-center">
                  <img src={calender} className="w-5 h-5" />
                </div>
                <p
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.black2,
                  }}
                >
                  My Request
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-[inset_0px_0px_4px_-2px_#00000033] p-6">
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#DBEAFE] flex items-center justify-center">
                  <img src={progress} className="w-5 h-5" alt="progress" />
                </div>

                <h3
                  style={{
                    ...FONTS.sub_head,
                    color: COLORS.black1,
                  }}
                >
                  Reading Progress - {memberYear}
                </h3>
              </div>

              <div className="text-right">
                <p
                  style={{
                    ...FONTS.overdue,
                    color: COLORS.black1,
                  }}
                >
                  {booksRead}/{goal}
                </p>
                <p

                  style={{
                    ...FONTS.cardsub_heading,
                    color: COLORS.gray,
                  }}
                >
                  Yearly Goal
                </p>
              </div>
            </div>

            <div style={{ width: "100%", height: "10px", backgroundColor: "#eee", borderRadius: "5px", overflow: "hidden" }}>
              <div style={{
                width: `${progressPercentage}%`, height: "100%", background: "linear-gradient(to right, blue, purple)"
              }} />
            </div>

            <p
              className=" mt-3"
              style={{
                ...FONTS.overdue_sub3,
                color: COLORS.sub_head,
              }}
            >
              {isCompletedGoal ? ("Congratulation You reached your goal") :
                (
                  <>
                    Great progress! You're {" "}
                    <span style={{ ...FONTS.cardheading, color: COLORS.purple }}>
                      {remainingBooks} books
                    </span> {" "}
                    away from your goal.
                  </>
                )}
            </p>
          </div>
        </div>
      </div>
      
      {/* Fine History Section */}
      <div className="bg-white rounded-2xl shadow-[0px_0px_7px_-2px_#00000040] mt-8 overflow-hidden">
        <div 
          className="px-6 py-4"
          style={{ background: BACKGROUND.main_bgheading }}
        >
          <div className="flex items-center gap-3">
            <div 
              className="p-2 rounded-lg"
              style={{ background: BACKGROUND.primaryGradient }}
            >
              <img src={whitedoller} className="w-5 h-5" />
            </div>
            <div>
              <h3 style={{ ...FONTS.sub_head, color: COLORS.black1 }}>Fine History</h3>
              <p style={{ ...FONTS.overdue_sub3, color: COLORS.black2 }}>List of all your library fines</p>
            </div>
          </div>
        </div>
        
        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="border-b border-gray-100">
                <tr>
                  <th className="pb-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Date</th>
                  <th className="pb-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Reason</th>
                  <th className="pb-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Method</th>
                  <th className="pb-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                  <th className="pb-3 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {fineHistory && fineHistory.length > 0 ? (
                  fineHistory.map((fine: any, idx: number) => (
                    <tr key={idx} className="hover:bg-gray-50/50 transition">
                      <td className="py-4 text-sm text-gray-600">
                        {fine.paidAt ? new Date(fine.paidAt).toLocaleDateString() : '--'}
                      </td>
                      <td className="py-4">
                        <p className="text-sm font-medium text-gray-800">{fine.reason}</p>
                      </td>
                      <td className="py-4">
                        {fine.paymentMethod ? (
                          <span className="px-2 py-0.5 rounded-full text-[10px] bg-blue-50 text-blue-600 font-medium whitespace-nowrap">
                            {fine.paymentMethod}
                          </span>
                        ) : (
                          <span className="text-gray-400 text-xs">--</span>
                        )}
                      </td>
                      <td className="py-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium whitespace-nowrap ${fine.status === 'PAID' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                          {fine.status || 'UNPAID'}
                        </span>
                      </td>
                      <td className="py-4 text-sm font-bold text-gray-900 text-right">
                        ₹{fine.amount}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-sm text-gray-400 italic">
                      No fine records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default ProfileDashboard;
