
import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import historygreen from "../assets/historygreen.png";

const HistoryHeader = () => {
  return (
    <div>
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
    </div>
  );
}

export default HistoryHeader