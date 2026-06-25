import { LineChart, Line, XAxis,YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { useEffect, useState } from "react";
import { getReadingActivityThunk } from "../../features/myProgress/thunks/myProgressThunk";
import { jwtDecode } from "jwt-decode";

const ReadingActivityChart = () => {

  const dispatch = useAppDispatch();

  const currentYear = new Date().getFullYear();

  const [selectedYear, setSelectedYear] = useState(currentYear);

  const { readingActivity = [] } = useAppSelector((state: any) => state.myProgress);

  const chartData = Array.isArray(readingActivity) ? readingActivity : [];

  useEffect(() => {

    const token = localStorage.getItem("authToken");

    if (!token) return;

    try {

      const decoded: any = jwtDecode(token);
      const userId = decoded.userId;
      dispatch( getReadingActivityThunk({ memberId: userId, year: selectedYear }) );

    } catch (error) {
      console.error("Token decode failed", error);
    }
  }, [dispatch, selectedYear]);

  return (
    <div className=" rounded-2xl  p-6 mt-6 mb-5">

      <div className="flex justify-between items-center mb-5">

        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Reading Activity
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            Monthly book borrowing activity
          </p>
        </div>

        <select
          value={selectedYear}
          onChange={(e) =>
            setSelectedYear(Number(e.target.value))
          }
          className="border border-gray-200 rounded-xl px-4 py-2 text-sm shadow-sm focus:outline-none"
        >
          { Array.from(
              { length: 5 },
              (_, index) => currentYear - index
            ).map((year) => (

              <option
                key={year}
                value={year}
              >
                {year}
              </option>

            ))
          }
        </select>
      </div>

      <div className="w-full h-87.5">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="books"
              stroke="#2563eb"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ReadingActivityChart;