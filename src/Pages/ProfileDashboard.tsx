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
import email from "../assets/email.png";
import phone from "../assets/phone.png";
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

const ProfileDashboard = () => {
  const cards = [
    {
      title: "Books Issued",
      value: "7",
      subtitle: "5 home + 2 in library",
      icon: booksIcon,
      bg: "bg-blue-600",
    },
    {
      title: "Pending Requests",
      value: "2",
      subtitle: "Awaiting approval",
      icon: pendingIcon,
      bg: "bg-orange-600",
    },
    {
      title: "Active Reservations",
      value: "1",
      subtitle: "In queue",
      icon: reserveIcon,
      bg: "bg-purple-600",
    },
    {
      title: "Overdue Books",
      value: "4",
      subtitle: "Please return soon!",
      icon: overdueIcon,
      bg: "bg-red-600",
    },
    {
      title: "Total Fines",
      value: "₹215",
      subtitle: "₹5 per day overdue",
      icon: fineIcon,
      bg: "bg-pink-600",
    },
  ];

  const statsData = [
    {
      id: 1,
      title: "Currently Reading",
      value: "7",
      icon: bookcard,
      gradient: "bg-gradient-to-br from-[#2B7FFF] to-[#155DFC]",
    },
    {
      id: 2,
      title: "Books Completed",
      value: "12",
      icon: request,
      gradient: "bg-gradient-to-br from-[#00C950] to-[#009966]",
    },
    {
      id: 3,
      title: "Pending Requests",
      value: "2",
      icon: clockcard,
      gradient: "bg-gradient-to-br from-[#FF6900] to-[#F54900]",
    },
    {
      id: 4,
      title: "Avg Rating Given",
      value: "4.5",
      icon: whitestar,
      gradient: "bg-gradient-to-br from-[#FF6900] to-[#F54900]",
    },
  ];

  const badges = [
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

  return (
    <div className="space-y-8 px-4 sm:px-6 lg:px-0">
      {/*  TOP CARDS  */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {cards.map((item, index) => (
          <div
            key={index}
            className={`${item.bg}  rounded-xl p-4 min-h-30`}
            style={{
              color: COLORS.white,
            }}
          >
            <div className="flex justify-between items-start">
              <img src={item.icon} className="w-6 h-6" />
              <h2 className="text-2xl font-bold">{item.value}</h2>
            </div>
            <p className="text-sm font-medium mt-4">{item.title}</p>
            <p className="text-xs mt-1 opacity-90">{item.subtitle}</p>
          </div>
        ))}
      </div>

      {/*  PROFILE SECTION */}
      <div className="relative rounded-xl shadow-md overflow-hidden">
        <div
          className=" h-28 px-6 flex items-end pb-6"
          style={{
            background: BACKGROUND.main_bg,
          }}
        >
          <h2
            className=" sm:text-2xl lg:text-3xl font-semibold  ml-28 sm:ml-32"
            style={{
              ...FONTS.maincontent,
              color: COLORS.white,
            }}
          >
            Benjamin Parker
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
                BP
              </div>

              <div className="absolute -bottom-1 -right-1 bg-green-500 w-8 h-8 rounded-full flex items-center justify-center border-2 border-white">
                <img src={whitetick} className="w-5 h-5" />
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4   ml-28 sm:ml-32">
            <div className="relative z-10 flex items-center gap-2 -mt-18 ml-0">
              <img src={mail} className="w-4 h-4" />

              <p
                className="sm:text-base break-all leading-none"
                style={{
                  ...FONTS.overdue_sub3_pop,
                  color: COLORS.black2,
                }}
              >
                ben.parker@gmail.com
              </p>
            </div>

            <span
              className=" text-xs px-4 py-1 rounded-full font-medium  -mt-20 w-fit"
              style={{
                ...FONTS.overdue_sub3,
                color: COLORS.green,
                background: BACKGROUND.bg_lightgreen4,
              }}
            >
              Active Since Jan 2024
            </span>
          </div>
        </div>
      </div>

      {/* STATS GRID  */}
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

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/*  LEFT SIDE  */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-[0px_0px_7px_-2px_#00000040]">
          {/* Header */}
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

          {/* Content */}
          <div className="p-6 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* FULL NAME */}
              <div
                className=" border-[1.17px] border-[#BEDBFF] p-5 rounded-xl"
                style={{
                  background: BACKGROUND.BlueSoft,
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <img src={profile1} className="w-4 h-4" />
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
                  Benjamin Parker
                </p>
              </div>

              {/* Member ID */}
              <div
                className=" border-[1.17px] border-[#E9D4FF] p-5 rounded-xl"
                style={{
                  background: BACKGROUND.purpleSoft,
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <img src={member} className="w-4 h-4" />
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
                  MEM-2024-0042
                </p>
              </div>

              {/* Email */}
              <div
                className=" border-[1.17px] border-[#B9F8CF] p-5 rounded-xl"
                style={{
                  background: BACKGROUND.greenSoft,
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <img src={email} className="w-4 h-4" />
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
                  ben.parker@gmail.com
                </p>
              </div>

              {/* Phone */}
              <div
                className=" border-[1.17px] border-[#FFD6A7] p-5 rounded-xl"
                style={{
                  background: BACKGROUND.orangeSoft,
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <img src={phone} className="w-4 h-4" />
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
                  +1 (555) 123-4567
                </p>
              </div>
            </div>

            {/* Address */}
            <div
              className=" border-[1.17px] border-[#C6D2FF] p-5 rounded-xl"
              style={{
                background: BACKGROUND.indigoSoft,
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <img src={location} className="w-4 h-4" />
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
                className="font-semibold text-gray-800"
                style={{
                  ...FONTS.overdue_sub3_pop,
                  color: COLORS.black1,
                }}
              >
                742 Evergreen Terrace, Springfield
              </p>
            </div>

            {/* Info Note */}
            <div className="bg-[EFF6FF] border-[1.17px] border-[#BEDBFF] p-4 rounded-xl flex items-start gap-3">
              <img src={alerticon1} className="w-4 h-4 mt-1" />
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

        {/* RIGHT SIDE */}
        <div className="flex flex-col gap-6">
          {/* Quick Actions */}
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
                className=" p-4 rounded-xl flex items-center gap-3 hover:bg-gray-100 cursor-pointer"
                style={{
                  background: BACKGROUND.lite_gray,
                }}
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
                className=" p-4 rounded-xl flex items-center gap-3 hover:bg-gray-100 cursor-pointer"
                style={{
                  background: BACKGROUND.lite_gray,
                }}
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
                className=" p-4 rounded-xl flex items-center gap-3 hover:bg-gray-100 cursor-pointer"
                style={{
                  background: BACKGROUND.lite_gray,
                }}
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
                  My Reservations
                </p>
              </div>
            </div>
          </div>

          {/* Reading Progress */}
          <div className="bg-white rounded-2xl shadow-[inset_0px_0px_4px_-2px_#00000033] p-6">
            <div className="flex justify-between items-center">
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
                  Reading Progress - 2024
                </h3>
              </div>

              <div className="text-right">
                <p
                  style={{
                    ...FONTS.overdue,
                    color: COLORS.black1,
                  }}
                >
                  12/20
                </p>
                <p
                  className="text-xs text-gray-500"
                  style={{
                    ...FONTS.cardsub_heading,
                    color: COLORS.gray,
                  }}
                >
                  Yearly Goal
                </p>
              </div>
            </div>

            <div className="w-full bg-gray-200 h-2 rounded-full mt-4">
              <div
                className=" h-2 rounded-full w-[60%]"
                style={{
                  background: BACKGROUND.secondaryGradient,
                }}
              ></div>
            </div>

            <p
              className=" mt-3"
              style={{
                ...FONTS.overdue_sub3,
                color: COLORS.sub_head,
              }}
            >
              Great progress! You're
              <p className="text-sm">
                <span
                  style={{
                    ...FONTS.cardheading,
                    color: COLORS.purple,
                  }}
                >
                  8 books
                </span>
                <span
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.sub_head,
                  }}
                >
                  {" "}
                  away from your goal.
                </span>
              </p>
            </p>
          </div>
        </div>
      </div>

      {/*  BADGES */}
      <div
        className=" rounded-2xl shadow-[0px_2px_4px_-2px_#0000001A,0px_4px_6px_-1px_#0000001A] p-6"
        style={{
          background: BACKGROUND.bg_white,
        }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div
            className=" p-2 rounded-full"
            style={{
              background: BACKGROUND.bg_lightyellow3,
            }}
          >
            <img src={member1} className="w-4 h-4" />
          </div>
          <h3
            style={{
              ...FONTS.sub_head,
              color: COLORS.black1,
            }}
          >
            Achievements & Badges
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {badges.map((badge) => (
            <div key={badge.id} className="text-center">
              <div
                className={`rounded-2xl p-5 shadow-[0px_4px_6px_-4px_#0000001A,0px_10px_15px_-3px_#0000001A] flex items-center justify-center mb-3 ${
                  badge.active
                    ? `bg-linear-to-r ${badge.gradient} text-white`
                    : "bg-[#D1D5DC] text-gray-400"
                }`}
              >
                <img src={badge.icon} className="w-6 h-6" />
              </div>

              <p
                className="text-sm font-medium"
                style={{
                  ...FONTS.overdue_btn,
                  color: badge.active ? COLORS.black2 : COLORS.gray,
                }}
              >
                {badge.title}
              </p>

              <p
                className="text-xs"
                style={{
                  ...FONTS.cardheading,
                  color: badge.active ? COLORS.gray : "#9CA3AF",
                }}
              >
                {badge.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM STATS */}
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
};

export default ProfileDashboard;
