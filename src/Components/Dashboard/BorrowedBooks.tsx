import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import bluebook from "../../assets/bluebook.png";
import arrow2 from "../../assets/arrow2.png";
import { useNavigate } from "react-router-dom";

const CurrentlyBorrowed = () => {
  const navigate = useNavigate();

  const books = [
    {
      title: "Design Patterns",
      author: "Gang of Four",
      issueId: "ISS-089",
      issueDate: "2024-01-15",
      dueDate: "2024-02-05",
      rack: "A-12",
      location: "Home",
      status: "Active",
    },

    {
      title: "Design Patterns",
      author: "Gang of Four",
      issueId: "ISS-089",
      issueDate: "2024-01-15",
      dueDate: "2024-02-05",
      rack: "A-12",
      location: "Home",
      status: "Active",
    },

    {
      title: "Design Patterns",
      author: "Gang of Four",
      issueId: "ISS-089",
      issueDate: "2024-01-15",
      dueDate: "2024-02-05",
      rack: "A-12",
      location: "In-Library",
      status: "Active",
    },

    {
      title: "You Don't Know JS",
      author: "Kyle Simpson",
      issueId: "ISS-089",
      issueDate: "2024-01-15",
      dueDate: "2024-02-05",
      fine: "₹55",
      rack: "A-12",
      location: "Home",
      status: "Overdue",
    },

    {
      title: "You Don't Know JS",
      author: "Kyle Simpson",
      issueId: "ISS-089",
      issueDate: "2024-01-15",
      dueDate: "2024-02-05",
      fine: "₹55",
      rack: "A-12",
      location: "Home",
      status: "Overdue",
    },
    {
      title: "You Don't Know JS",
      author: "Kyle Simpson",
      issueId: "ISS-089",
      issueDate: "2024-01-15",
      dueDate: "2024-02-05",
      fine: "₹55",
      rack: "A-12",
      location: "In-Library",
      status: "Overdue",
    },
  ];

  return (
    
      <div
        className="rounded-xl p-4 shadow"
        style={{ background: BACKGROUND.bg_white }}
      >
      
        <div
          className="flex flex-wrap items-center justify-between mb-4 px-4 py-2 rounded-lg"
          style={{ background: BACKGROUND.bg_lightpurple }}
        >
          <div
            className="flex items-center gap-2"
            style={{ ...FONTS.sub_head, color: COLORS.black1 }}
          >
            <img src={bluebook} className="w-5 h-5" alt="" />
            Currently Borrowed Books
          </div>

          <button
            onClick={() => navigate("/my-books")}
            className="flex items-center gap-2"
            style={{ ...FONTS.cardheading, color: COLORS.purple }}
          >
            View All
            <img src={arrow2} className="w-4 h-4" alt="" />
          </button>
        </div>

        {/* card */}
        <div className="space-y-4">
          {books.map((book, index) => {
            const isOverdue = book.status === "Overdue";

            return (
              <div
                key={index}
                className={`rounded-lg px-4 py-4 text-sm ${
                  isOverdue
                    ? "bg-[#FEF2F2] border border-red-200"
                    : "bg-[#F9FAFB] border border-gray-200"
                }`}
                style={
                  isOverdue
                    ? { boxShadow: "inset 0px 0px 4px 0px #E7000B" }
                    : {}
                }
              >
               
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <h3
                      className="font-semibold"
                      style={{
                        ...FONTS.browseBooks_cardhead,
                        color: COLORS.black1,
                      }}
                    >
                      {book.title}
                    </h3>
                    <p
                      style={{
                        ...FONTS.section_column2,
                        color: COLORS.sub_head,
                      }}
                    >
                      by {book.author}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        book.location === "Home"
                          ? "bg-[#DBEAFE] text-[#3F27FC]"
                          : "bg-[#FFD1D3] text-[#E7000B]"
                      }`}
                    >
                      {book.location}
                    </span>

                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        isOverdue
                          ? "bg-[#FFD1D3] text-[#E7000B]"
                          : "bg-[#CBF9DD] text-[#00A63E]"
                      }`}
                    >
                      {book.status}
                    </span>
                  </div>
                </div>

               
                <div
                  className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-4"
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray,
                  }}
                >
                  <div>
                    <p>Issue ID</p>
                    <p
                      style={{ ...FONTS.section_column2, color: COLORS.black1 }}
                    >
                      {book.issueId}
                    </p>
                  </div>

                  <div>
                    <p>Issue Date</p>
                    <p
                      style={{ ...FONTS.section_column2, color: COLORS.black1 }}
                    >
                      {book.issueDate}
                    </p>
                  </div>

                  <div>
                    <p>Due Date</p>
                    <p
                      style={{
                        ...FONTS.section_column2,
                        color: isOverdue ? COLORS.red : COLORS.black1,
                      }}
                    >
                      {book.dueDate}
                    </p>
                  </div>

                  <div>
                    <p>Fine</p>
                    {book.fine ? (
                      <p
                        style={{ ...FONTS.section_column2, color: COLORS.red }}
                      >
                        {book.fine}
                      </p>
                    ) : (
                      <p className="text-transparent select-none">—</p>
                    )}
                  </div>

                  <div>
                    <p>Rack</p>
                    <p
                      style={{ ...FONTS.section_column2, color: COLORS.black1 }}
                    >
                      {book.rack}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    
  );
};

export default CurrentlyBorrowed;
