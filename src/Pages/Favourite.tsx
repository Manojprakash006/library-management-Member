import blueheart from "../assets/blueheart.png";
import { FONTS, COLORS,} from "../UiConstants";
import BookGrid from "../Components/BrowseBooks/BookGrid";
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { fetchFavourites } from "../features/favourites/thunks/favouriteThunk";
import { useAppDispatch } from "../store/hooks";

export default function App() {
    
  const dispatch = useAppDispatch();

  useEffect(() => {
  const token = localStorage.getItem("authToken");

  if (token) {
    const decoded: any = jwtDecode(token);
    const userId = decoded.userId;

    dispatch(fetchFavourites(userId));
  }
}, []);

  const [searchText] = useState("");
  
  return (
    <div className=" bg-white p-4  space-y-2  sm:p-6">
      <div className="flex items-center gap-3 ">
        <img src={blueheart} alt="icon" className="w-6 h-6" />
        <h1
          className="text-xl font-semibold"
          style={{
            ...FONTS.page_heading,
            color: COLORS.black1,
          }}
        >
          My Favourites
        </h1>
      </div>

      <div className="pt-4 ">
        <BookGrid
          onView={() => {}}
          onRequest={() => {}}
          isFavouritePage={true}
          onViewReviews={() => {}}
          searchText={searchText}
        />
      </div>

     
    </div>
  );
}
