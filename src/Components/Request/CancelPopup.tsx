
// import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
// import cancel from "../../assets/cancel.png";
// import close from "../assets/close.png";
// import warningicon from "../assets/warningicon.png";

// interface Props {
//   onClose: () => void;
//   onConfirm: () => void;
// }

// export default function CancelPopup({ onClose, onConfirm }: Props) {
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6">
//       <div className="w-full max-w-xl bg-white rounded-xl shadow-lg overflow-hidden mx-auto">
//         <div
//           className="flex items-center justify-between bg-yellow-100 px-5 py-4"
//           style={{
//             background: BACKGROUND.bg_yellow_request,
//           }}
//         >
//           <div className="flex items-center gap-3">
//             <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0">
//               <span className="inline-flex items-center justify-center">
//                 <img src={cancel} alt="close" className="w-8 h-8" />
//               </span>
//             </div>
//             <h2
//               style={{
//                 ...FONTS.section_head,
//                 color: COLORS.black1,
//               }}
//             >
//               Cancel Request
//             </h2>
//           </div>
//           <button
//             onClick={onclose}
//             className="p-1 hover:opacity-70 transition"
//           >
//             <img src={close} alt="close" className="w-4 h-4" />
//           </button>
//         </div>

//         <div className="p-6 space-y-5">
//           <div
//             className="flex gap-3  border border-red-300 rounded-lg p-4"
//             style={{
//               background: BACKGROUND.bg_litepink1,
//             }}
//           >
//             {" "}
//             <img
//               src={warningicon}
//               alt="warning"
//               className="w-5 h-5 mt-1 shrink-0"
//             />
//             <div
//               style={{
//                 ...FONTS.overdue_sub3,
//                 color: COLORS.alertoverdue_popup,
//               }}
//             >
//               <p
//                 className="font-semibold"
//                 style={{
//                   ...FONTS.overdue_sub3,
//                   color: COLORS.alertoverdue_popup,
//                 }}
//               >
//                 Are you sure?
//               </p>
//               <p
//                 style={{
//                   ...FONTS.overdue_sub3,
//                   color: COLORS.alertoverduesub_popup,
//                 }}
//               >
//                 This action cannot be undone. You will need to submit a new
//                 request if you change your mind.
//               </p>
//             </div>
//           </div>

//           <div className="space-y-4 text-sm">
//             <div className="flex flex-col sm:flex-row justify-between sm:items-center pb-2 gap-1">
//               <span
//                 style={{
//                   ...FONTS.overdue_sub3,
//                   color: COLORS.sub_head,
//                 }}
//               >
//                 Book Title:
//               </span>
//               <span
//                 className=" wrap-break-words"
//                 style={{
//                   ...FONTS.cardheading,
//                   color: COLORS.black1,
//                 }}
//               >
//                 The Art of Computer Programming
//               </span>
//             </div>
//             <div className="flex flex-col sm:flex-row justify-between sm:items-center pb-2 gap-1">
//               <span
//                 style={{
//                   ...FONTS.overdue_sub3,
//                   color: COLORS.sub_head,
//                 }}
//               >
//                 Author:
//               </span>
//               <span
//                 style={{
//                   ...FONTS.cardheading,
//                   color: COLORS.black1,
//                 }}
//               >
//                 Donald Knuth
//               </span>
//             </div>
//             <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-1">
//               <span
//                 style={{
//                   ...FONTS.overdue_sub3,
//                   color: COLORS.sub_head,
//                 }}
//               >
//                 Request ID:
//               </span>
//               <span
//                 style={{
//                   ...FONTS.cardheading,
//                   color: COLORS.black1,
//                 }}
//               >
//                 REQ-145
//               </span>
//             </div>
//           </div>
//         </div>

//         <div className="flex flex-col sm:flex-row gap-4 p-6 pt-0">
//           <button
//             onClick={() => setShowCancelPopup(false)}
//             className="w-full sm:w-1/2  py-2 rounded-lg hover:bg-gray-300 transition"
//             style={{
//               ...FONTS.overdue_sub3_pop,
//               background: BACKGROUND.bg_dark_gray,
//             }}
//           >
//             Keep Request
//           </button>
//           <button
//             onClick={() => {
//               setShowCancelPopup(false);
//               setShowCancelSuccess(true);
//             }}
//             className="w-full sm:w-1/2  py-2 rounded-lg hover:bg-red-700 transition"
//             style={{
//               ...FONTS.overdue_sub3_pop,
//               color: COLORS.white,
//               background: BACKGROUND.bg_red,
//             }}
//           >
//             Cancel Request
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }
