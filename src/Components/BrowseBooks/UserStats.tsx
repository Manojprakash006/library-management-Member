import React from 'react'

import { FONTS} from "../../UiConstants";
import send from "../../assets/send.png";
import request from "../../assets/request.png";
import profile from "../../assets/profile.png";


 const UserStats = () => {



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
    <div>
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
  )
}
export default UserStats