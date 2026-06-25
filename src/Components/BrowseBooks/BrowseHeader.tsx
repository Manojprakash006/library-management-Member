import { useState } from "react";
import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import search from "../../assets/search.png";
import whitesearch from "../../assets/whitesearch.png";

interface Props {
  searchText: string;
  setSearchText: (value: string) => void;
  onSuggestClick: () => void;
  activeTab: "books" | "suggestions";
  setActiveTab: (tab: "books" | "suggestions") => void;
}

const BrowseHeader = ({
  searchText,
  setSearchText,
  onSuggestClick,
  activeTab,
  setActiveTab,
}: Props) => {
  const [isBlueSearch, setIsBlueSearch] = useState(true);

  return (
    <div
      className="rounded-lg px-4 py-4 flex flex-col gap-4 mb-6 mt-5 w-full"
      style={{ background: BACKGROUND.bg_lightblue }}
    >
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <img src={search} alt="icon" className="w-6 h-6" />

          <h1
            className="text-xl font-semibold"
            style={{ ...FONTS.page_heading, color: COLORS.black1 }}
          >
            Browse Books
          </h1>
        </div>

        <button
          onClick={onSuggestClick}
          className="px-4 py-2 rounded-lg bg-purple-600 text-white text-sm font-semibold hover:bg-purple-700 transition-all"
        >
          + Suggest Book
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-3">
        <button
          onClick={() => setActiveTab("books")}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
            activeTab === "books"
              ? "bg-blue-600 text-white"
              : "bg-white text-gray-600"
          }`}
        >
          Books
        </button>

        <button
          onClick={() => setActiveTab("suggestions")}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
            activeTab === "suggestions"
              ? "bg-blue-600 text-white"
              : "bg-white text-gray-600"
          }`}
        >
          Suggestions
        </button>
      </div>

      {activeTab === "books" && (
        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <div className="relative grow">
            <input
              type="text"
              placeholder="Search by title, author or category..."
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
        </div>
      )}
    </div>
  );
};

export default BrowseHeader;