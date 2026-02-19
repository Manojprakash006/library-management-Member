import React from 'react'
import booksIcon from "../../assets/bookcard.png";
import pendingIcon from "../../assets/clockcard.png";
import reserveIcon from "../../assets/calendorcard.png";
import overdueIcon from "../../assets/notcard.png";
import fineIcon from "../../assets/dollrcard.png";
import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";

const statusCards = () => {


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

  return (
    <div>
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
    


    </div>
  )
}

export default statusCards