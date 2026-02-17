// import calender from "../assets/calender.png";
// import send from "../assets/send.png";
// import request from "../assets/request.png";
// import profile from "../assets/profile.png";
// import { useState } from "react";
// import warningicon from "../assets/warningicon.png";
// import cancel from "../assets/cancel.png";
// import success from "../assets/success.png";

// const stats = [
//   {
//     id: 1,
//     value: "12",
//     label: "Books Read",
//     icon: request,
//     bg: "bg-green-100",
//     border: "border-green-300",
//     iconBg: "bg-green-500",
//     text: "text-green-700",
//     subText: "text-green-600",
//   },
//   {
//     id: 2,
//     value: "18",
//     label: "Total Requests",
//     icon: send,
//     bg: "bg-blue-100",
//     border: "border-blue-300",
//     iconBg: "bg-blue-500",
//     text: "text-blue-700",
//     subText: "text-blue-600",
//   },
//   {
//     id: 3,
//     value: "Jan 2024",
//     label: "Member Since",
//     icon: profile,
//     bg: "bg-purple-100",
//     border: "border-purple-300",
//     iconBg: "bg-purple-500",
//     text: "text-purple-700",
//     subText: "text-purple-600",
//   },
// ];

// export default function MyReservations() {
//   const [showReservationDetails, setShowReservationDetails] = useState(false);
//   const [showCancelReservation, setShowCancelReservation] = useState(false);
//   const [showCancelSuccess, setShowCancelSuccess] = useState(false);

//   return (
//     <div className="min-h-screen bg-gray-100 px-4 py-6 sm:px-6 lg:px-8">
//       {/* HEADER */}
//       <div className="bg-purple-50 border border-purple-100 rounded-lg px-4 py-3 flex items-center gap-2 mb-6 w-full sm:w-auto">
//         <img src={calender} alt="icon" className="w-4 h-4 shrink-0" />
//         <h2 className="font-semibold text-gray-800 text-sm truncate">
//           My Reservations (1)
//         </h2>
//       </div>

//       {/* RESERVATION CARD */}
//       <div className="bg-gray-200 shadow-[0_0_4px_0_rgba(0,0,0,0.25)] rounded-xl p-5 flex flex-col lg:flex-row justify-between items-start gap-5 w-full">
//         {/* LEFT SIDE */}
//         <div className="space-y-3 w-full lg:w-auto">
//           {/* TITLE + BADGES */}
//           <div className="flex flex-wrap items-center gap-2">
//             <h3 className="font-semibold text-gray-800 text-sm wrap-break-words">
//               Effective Java
//             </h3>
//             <span className="px-3 py-1 text-xs rounded-full bg-purple-300 text-purple-600 whitespace-nowrap">
//               Active
//             </span>
//             <span className="px-3 py-1 text-xs rounded-full bg-blue-300 text-blue-600 whitespace-nowrap">
//               Position: #2
//             </span>
//           </div>

//           {/* AUTHOR */}
//           <p className="text-xs text-gray-500">by Joshua Bloch</p>

//           {/* DETAILS GRID */}
//           <div className="flex flex-wrap gap-6 sm:gap-16 text-xs text-gray-500 mt-2">
//             <div>
//               <p>Reservation ID</p>
//               <p className="font-medium text-gray-800 mt-1">RES-023</p>
//             </div>
//             <div>
//               <p>Date</p>
//               <p className="font-medium text-gray-800 mt-1">2024-01-28</p>
//             </div>
//             <div>
//               <p>Est. Availability</p>
//               <p className="font-medium text-gray-800 mt-1">2024-02-10</p>
//             </div>
//           </div>
//         </div>

//         {/* RIGHT SIDE BUTTONS */}
//         <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto mt-0 lg:mt-9">
//           <button
//             onClick={() => {
//               setShowReservationDetails(false);
//               setShowCancelReservation(true);
//             }}
//             className="bg-red-600 text-white px-4 py-1.5 rounded-lg hover:bg-red-700 transition w-full sm:w-auto"
//           >
//             Cancel
//           </button>

//           <button
//             onClick={() => setShowReservationDetails(true)}
//             className="px-4 py-1.5 text-xs rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition w-full sm:w-auto"
//           >
//             View Details
//           </button>

//           {/* RESERVATION DETAILS MODAL */}
//           {showReservationDetails && (
//             <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6">
//               <div className="w-full max-w-xl bg-white rounded-xl shadow-2xl overflow-hidden mx-auto">
//                 {/* HEADER */}
//                 <div className="flex items-center justify-between bg-purple-100 px-5 py-4">
//                   <div className="flex items-center gap-3">
//                     <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center shrink-0">
//                       <img src={calender} alt="icon" className="w-4 h-4" />
//                     </div>
//                     <h2 className="text-lg font-semibold text-gray-800">
//                       Reservation Details
//                     </h2>
//                   </div>
//                   <button
//                     onClick={() => setShowReservationDetails(false)}
//                     className="text-gray-600 hover:text-gray-900"
//                   >
//                     ✕
//                   </button>
//                 </div>

//                 {/* CONTENT */}
//                 <div className="p-6 space-y-6">
//                   <div>
//                     <h3 className="text-lg font-semibold text-gray-800 wrap-break-words">
//                       Effective Java
//                     </h3>
//                     <p className="text-sm text-gray-500">by Joshua Bloch</p>
//                   </div>

//                   <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-sm text-purple-700">
//                     <p className="font-medium">Queue Position: #2</p>
//                     <p className="text-xs mt-1">
//                       You will be notified when the book is available
//                     </p>
//                   </div>

//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-10 text-sm">
//                     <div>
//                       <p className="text-gray-400">Reservation ID</p>
//                       <p className="font-medium text-gray-800">RES-023</p>
//                     </div>
//                     <div>
//                       <p className="text-gray-400">Reserved On</p>
//                       <p className="font-medium text-gray-800">2024-01-25</p>
//                     </div>
//                     <div>
//                       <p className="text-gray-400">ISBN</p>
//                       <p className="font-medium text-gray-800 wrap-break-words">
//                         978-0134685991
//                       </p>
//                     </div>
//                     <div>
//                       <p className="text-gray-400">Est. Availability</p>
//                       <p className="font-medium text-green-600">2024-02-10</p>
//                     </div>
//                     <div>
//                       <p className="text-gray-400">Category</p>
//                       <p className="font-medium text-gray-800 wrap-break-words">
//                         Programming
//                       </p>
//                     </div>
//                     <div>
//                       <p className="text-gray-400">Rack Location</p>
//                       <p className="font-medium text-gray-800">B-12</p>
//                     </div>
//                   </div>
//                 </div>

//                 {/* FOOTER */}
//                 <div className="flex flex-col sm:flex-row gap-4 p-6 pt-0">
//                   <button
//                     onClick={() => setShowReservationDetails(false)}
//                     className="w-full sm:w-1/2 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition"
//                   >
//                     Close
//                   </button>
//                   <button
//                     onClick={() => {
//                       setShowReservationDetails(false);
//                       setShowCancelReservation(true);
//                     }}
//                     className="w-full sm:w-1/2 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
//                   >
//                     Cancel Reservation
//                   </button>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* CANCEL RESERVATION CONFIRMATION MODAL */}
//           {showCancelReservation && (
//             <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6">
//               <div className="w-full max-w-xl bg-white rounded-xl shadow-2xl overflow-hidden mx-auto">
//                 {/* HEADER */}
//                 <div className="flex items-center justify-between bg-yellow-100 px-5 py-4">
//                   <div className="flex items-center gap-3">
//                     <div className="w-8 h-8 flex items-center justify-center shrink-0">
//                       <img src={cancel} alt="icon" className="w-8 h-8" />
//                     </div>
//                     <h2 className="text-lg font-semibold text-gray-800">
//                       Cancel Reservation
//                     </h2>
//                   </div>
//                   <button
//                     onClick={() => setShowCancelReservation(false)}
//                     className="text-gray-600 hover:text-gray-900"
//                   >
//                     ✕
//                   </button>
//                 </div>

//                 {/* CONTENT */}
//                 <div className="p-6 space-y-5">
//                   <div className="flex gap-3 bg-red-50 border border-red-300 rounded-lg p-4">
//                     <img
//                       src={warningicon}
//                       alt="warning"
//                       className="w-5 h-5 mt-1 shrink-0"
//                     />
//                     <div className="text-sm text-red-600">
//                       <p className="font-semibold">Are you sure?</p>
//                       <p>
//                         You will lose your position in the queue (#2). You'll
//                         need to make a new reservation if you change your mind.
//                       </p>
//                     </div>
//                   </div>

//                   <div className="space-y-4 text-sm">
//                     <div className="flex flex-col sm:flex-row justify-between sm:items-center pb-2 gap-1">
//                       <span className="text-gray-500">Book Title:</span>
//                       <span className="font-medium text-gray-800 wrap-break-words">
//                         Effective Java
//                       </span>
//                     </div>
//                     <div className="flex flex-col sm:flex-row justify-between sm:items-center pb-2 gap-1">
//                       <span className="text-gray-500">Author:</span>
//                       <span className="text-gray-800">Joshua Bloch</span>
//                     </div>
//                     <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-1">
//                       <span className="text-gray-500">Reservation ID:</span>
//                       <span className="text-gray-800">RES-023</span>
//                     </div>
//                   </div>
//                 </div>

//                 {/* FOOTER */}
//                 <div className="flex flex-col sm:flex-row gap-4 p-6 pt-0">
//                   <button
//                     onClick={() => setShowCancelReservation(false)}
//                     className="w-full sm:w-1/2 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition"
//                   >
//                     Keep Reservation
//                   </button>
//                   <button
//                     onClick={() => {
//                       setShowCancelReservation(false);
//                       setShowCancelSuccess(true);
//                     }}
//                     className="w-full sm:w-1/2 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
//                   >
//                     Cancel Reservation
//                   </button>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* CANCEL SUCCESS MODAL */}
//           {showCancelSuccess && (
//             <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6">
//               <div className="w-full max-w-xl bg-white rounded-xl shadow-2xl overflow-hidden mx-auto">
//                 {/* HEADER */}
//                 <div className="flex items-center justify-between bg-green-100 px-5 py-4">
//                   <div className="flex items-center gap-3">
//                     <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center shrink-0">
//                       <img src={success} alt="success" className="w-4 h-4" />
//                     </div>
//                     <h2 className="text-lg font-semibold text-gray-800">
//                       Success!
//                     </h2>
//                   </div>
//                   <button
//                     onClick={() => setShowCancelSuccess(false)}
//                     className="text-gray-600 hover:text-gray-900"
//                   >
//                     ✕
//                   </button>
//                 </div>

//                 {/* CONTENT */}
//                 <div className="p-6">
//                   <div className="flex gap-3 bg-green-50 border border-green-300 rounded-lg p-4 text-sm text-green-700">
//                     <img
//                       src={success}
//                       alt="success"
//                       className="w-5 h-5 mt-1 shrink-0"
//                     />
//                     <p className="wrap-break-words">
//                       Reservation <span className="font-semibold">RES-023</span>{" "}
//                       for{" "}
//                       <span className="font-semibold">“Effective Java”</span>{" "}
//                       has been cancelled successfully.
//                     </p>
//                   </div>
//                 </div>

//                 {/* FOOTER */}
//                 <div className="px-6 pb-6">
//                   <button
//                     onClick={() => setShowCancelSuccess(false)}
//                     className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
//                   >
//                     Close
//                   </button>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* STATS CARDS */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
//         {stats.map((item) => (
//           <div
//             key={item.id}
//             className={`flex items-center gap-3 ${item.bg} ${item.border} border px-5 py-3 rounded-xl w-full`}
//           >
//             <div className={`${item.iconBg} p-2 rounded-full shrink-0`}>
//               <img src={item.icon} className="w-4 h-4" alt="" />
//             </div>
//             <div className="min-w-0">
//               <p className={`text-lg font-semibold ${item.text} truncate`}>
//                 {item.value}
//               </p>
//               <p className={`text-xs ${item.subText} truncate`}>{item.label}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
