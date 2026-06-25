import { BookOpen, RotateCw, AlertTriangle, CheckCircle, IndianRupee, ShieldAlert } from "lucide-react";
import { useAppSelector } from "../../store/hooks";

const ProgressSummaryCards = () => {
  
  const { summary } = useAppSelector((state: any) => state.myProgress);
  const { overdueBooks } = useAppSelector((state: any) => state.myProgress);

  const overDueCount = overdueBooks.map((item: any) => item.overDue);
  const totalFinesForOverdue = overDueCount*10;

  const stats = [
    {
      title: "Books Issued",
      value: summary?.booksIssued || 0,
      icon: BookOpen,
      bg: "bg-blue-100",
      text: "text-blue-600",
    },
    {
      title: "Books Returned",
      value: summary?.booksReturned || 0,
      icon: CheckCircle,
      bg: "bg-green-100",
      text: "text-green-600",
    },
    {
      title: "Renewed Books",
      value: summary?.renewedBooks || 0,
      icon: RotateCw,
      bg: "bg-yellow-100",
      text: "text-yellow-600",
    },
    {
      title: "Overdue Books",
      value: summary?.overdueBooks || 0,
      fine: totalFinesForOverdue,
      icon: AlertTriangle,
      bg: "bg-red-100",
      text: "text-red-600",
    },
    {
      title: "Fine Paid",
      value: summary?.finePaid || 0,
      icon: IndianRupee,
      bg: "bg-purple-100",
      text: "text-purple-600",
    },
    {
      title: "Lost/Damaged",
      value: summary?.lostOrDamaged || 0,
      icon: ShieldAlert,
      bg: "bg-pink-100",
      text: "text-pink-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-5">
      {stats.map((item, index) => {
        const Icon = item.icon;

        return (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition-all duration-300 border border-gray-100"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">{item.title}</p>

                <h2 className="text-3xl font-bold mt-2 text-gray-800">
                  {item.value}
                </h2>
                {item.fine ? (
                  <p className="text-red-500">{`Total Fines : ₹${item.fine}`}</p>
                ) : ""}
              </div>

              <div
                className={`p-4 rounded-2xl ${item.bg}`}
              >
                <Icon className={`w-7 h-7 ${item.text}`} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProgressSummaryCards;