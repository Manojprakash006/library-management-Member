import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { useAppSelector } from "../../store/hooks";

const ReadingStatusPieChart = () => {

  const { summary, loading } = useAppSelector((state: any) => state.myProgress);
  
  const statusData = [
    { name: "Returned", value: summary?.booksReturned || 0 },
    { name: "Renewed", value: summary?.renewedBooks || 0 },
    { name: "Overdue", value: summary?.overdueBooks || 0 },
    { name: "Lost", value: summary?.lostOrDamaged || 0 },
    { name: "Borrowed", value: summary?.booksIssued || 0 },
  ];
  
  const COLORS = [
    "#22c55e",
    "#3b82f6",
    "#f59e0b",
    "#ef4444",
    "#243c5a"
  ];

  return (
    <div className="rounded-2xl p-6 mb-5">
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-gray-800">
          Reading Status
        </h2>

        <p className="text-gray-500 text-sm mt-1">
          Overview of your reading activities
        </p>
      </div>

      <div className="w-full h-87.5">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={statusData}
              cx="50%"
              cy="50%"
              outerRadius={110}
              dataKey="value"
              label
            >
              {statusData.map((_entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />

            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ReadingStatusPieChart;