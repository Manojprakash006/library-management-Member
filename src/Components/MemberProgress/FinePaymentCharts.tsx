import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { jwtDecode } from "jwt-decode";
import { getFinePaymentsThunk } from "../../features/myProgress/thunks/myProgressThunk";

const FinePaymentChart = () => {

  const dispatch = useAppDispatch();

  const currentYear = new Date().getFullYear();

  const [selectedYear, setSelectedYear] = useState(currentYear);

  const { finePayments } = useAppSelector( (state: any) => state.myProgress );

  const chartData = finePayments?.data || [];

  useEffect(() => {

    const token = localStorage.getItem("authToken");

    if (!token) return;

    try {

      const decoded: any = jwtDecode(token);

      const userId = decoded.userId;

      dispatch(
        getFinePaymentsThunk({
          memberId: userId,
          year: selectedYear,
        })
      );

    } catch (error) {

      console.error(error);

    }

  }, [dispatch, selectedYear]);

  return (

    <div className="rounded-3xl  p-6">

      <div className="flex justify-between items-center mb-5">

        <div>

          <h2 className="text-2xl font-bold text-gray-800">
            Fine Payments
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            Monthly fine payment analytics
          </p>

        </div>

        <select
          value={selectedYear}
          onChange={(e) =>
            setSelectedYear(Number(e.target.value))
          }
          className="border border-gray-200 rounded-xl px-4 py-2 text-sm shadow-sm focus:outline-none"
        >
          {
            Array.from(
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

        <ResponsiveContainer width="100%" height="100%">

          <BarChart
            data={chartData}
            barCategoryGap={18}
          >

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              tick={{ fontSize: 12 }}
            />

            <YAxis
              tick={{ fontSize: 12 }}
            />

            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "none",
                boxShadow:
                  "0 4px 20px rgba(0,0,0,0.1)",
              }}
            />

            <Bar
              dataKey="amount"
              radius={[12, 12, 0, 0]}
            >

              {
                chartData.map(
                  (_: any, index: number) => (

                    <Cell
                      key={index}
                      fill={
                        index % 2 === 0
                          ? "#7c3aed"
                          : "#8b5cf6"
                      }
                    />

                  )
                )
              }

            </Bar>

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
};

export default FinePaymentChart;