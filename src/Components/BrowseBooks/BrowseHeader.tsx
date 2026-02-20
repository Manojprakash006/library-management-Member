




import { useState } from "react";
import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import search from "../../assets/search.png";
import whitesearch from "../../assets/whitesearch.png";
import filter from "../../assets/filter.png";

interface Props {
  searchText: string;
  setSearchText: (value: string) => void;
}

const BrowseHeader = ({ searchText, setSearchText }: Props) => {
  const [isBlueSearch, setIsBlueSearch] = useState(true);

  return (
    <div
      className="rounded-lg px-4 py-4 flex flex-col gap-3 mb-6 mt-5 w-full sm:w-auto"
      style={{ background: BACKGROUND.bg_lightblue }}
    >
      <div className="flex items-center gap-3">
        <img src={search} alt="icon" className="w-6 h-6" />
        <h1
          className="text-xl font-semibold"
          style={{ ...FONTS.page_heading, color: COLORS.black1 }}
        >
          Browse Books
        </h1>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 w-full max-w-7xl ml-0">
        <div className="relative grow">
          <input
            type="text"
            placeholder="Search by title, author or ISBN..."
            className="w-full bg-white rounded-lg shadow-[0_0_4px_0_rgba(0,0,0,0.25)] pl-10 pr-4 py-2 outline-none"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <img
            src={isBlueSearch ? search : whitesearch}
            alt="search"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 cursor-pointer"
            onClick={() => setIsBlueSearch(!isBlueSearch)}
          />
        </div>

        <button
          className="flex items-center justify-center gap-2 rounded-lg px-4 py-2"
          style={{
            ...FONTS.Filter,
            color: COLORS.white,
            background: BACKGROUND.bg_purple,
          }}
        >
          <img src={filter} alt="filter" className="w-5 h-5" />
          Filters
        </button>
      </div>
    </div>
  );
};

export default BrowseHeader;

