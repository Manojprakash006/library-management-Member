import {
  ShieldAlert,
  AlertTriangle,
  BookX,
  Clock3,
  IndianRupee,
  FileWarning,
} from "lucide-react";

import { useMemo, useState } from "react";
import { useAppSelector } from "../../store/hooks";

interface DamageHistory {
  id: string;
  bookTitle: string;
  condition: "Damaged" | "Lost";
  fine: number;
  date: string;
  remarks?: string;
}

const DamagedHistoryTable = () => {

  const [activeTab, setActiveTab] = useState<
    "damage" | "overdue"
  >("damage");

  const { damageHistory, overdueBooks } =
    useAppSelector((state: any) => state.myProgress);

  const damageSummary = useMemo(() => {

    const lostCount = damageHistory.filter(
      (item: DamageHistory) => item.condition === "Lost"
    ).length;

    const damagedCount = damageHistory.filter(
      (item: DamageHistory) => item.condition === "Damaged"
    ).length;

    const totalFine = damageHistory.reduce(
      (sum: number, item: DamageHistory) => sum + item.fine,
      0
    );

    return {
      lostCount,
      damagedCount,
      totalFine,
    };

  }, [damageHistory]);

  const overdueSummary = useMemo(() => {

    const totalBooks = overdueBooks.length;

    const totalDays = overdueBooks.reduce(
      (sum: number, item: any) => sum + item.overDue,
      0
    );

    const estimatedFine = overdueBooks.reduce(
      (sum: number, item: any) => sum + item.overDue * 10,
      0
    );

    return {
      totalBooks,
      totalDays,
      estimatedFine,
    };

  }, [overdueBooks]);

  return (

    <div className="rounded-3xl  bg-white/90 backdrop-blur-sm p-6">

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">

        <div>

          <div className="flex items-center gap-3">

            <div className="w-12 h-12 rounded-2xl bg-linear-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg">

              <ShieldAlert className="text-white" size={24} />

            </div>

            <div>

              <h2 className="text-2xl font-bold text-gray-800">
                Library Risk & Activity
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Track overdue books, damages and penalties
              </p>

            </div>

          </div>

        </div>

        <div className="flex bg-gray-100 rounded-2xl p-1.5 w-fit">

          <button
            onClick={() => setActiveTab("damage")}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
              activeTab === "damage"
                ? "bg-white shadow text-red-500"
                : "text-gray-500 hover:text-red-400"
            }`}
          >
            Damage Records
          </button>

          <button
            onClick={() => setActiveTab("overdue")}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
              activeTab === "overdue"
                ? "bg-white shadow text-orange-500"
                : "text-gray-500 hover:text-orange-400"
            }`}
          >
            Overdue Books
          </button>

        </div>

      </div>

      {activeTab === "damage" ? (

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

          <div className="rounded-2xl border border-red-100 bg-linear-to-br from-red-50 to-white p-5">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Lost Books
                </p>

                <h3 className="text-3xl font-bold text-red-600 mt-1">
                  {damageSummary.lostCount}
                </h3>

              </div>

              <div className="w-12 h-12 rounded-xl bg-red-500 flex items-center justify-center">

                <BookX className="text-white" size={22} />

              </div>

            </div>

          </div>

          <div className="rounded-2xl border border-orange-100 bg-linear-to-br from-orange-50 to-white p-5">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Damaged Books
                </p>

                <h3 className="text-3xl font-bold text-orange-500 mt-1">
                  {damageSummary.damagedCount}
                </h3>

              </div>

              <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center">

                <FileWarning className="text-white" size={22} />

              </div>

            </div>

          </div>

          <div className="rounded-2xl border border-purple-100 bg-linear-to-br from-purple-50 to-white p-5">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Total Fine
                </p>

                <h3 className="text-3xl font-bold text-purple-600 mt-1">
                  ₹{damageSummary.totalFine}
                </h3>

              </div>

              <div className="w-12 h-12 rounded-xl bg-purple-500 flex items-center justify-center">

                <IndianRupee className="text-white" size={22} />

              </div>

            </div>

          </div>

        </div>

      ) : (

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

          <div className="rounded-2xl border border-orange-100 bg-linear-to-br from-orange-50 to-white p-5">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Overdue Books
                </p>

                <h3 className="text-3xl font-bold text-orange-500 mt-1">
                  {overdueSummary.totalBooks}
                </h3>

              </div>

              <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center">

                <AlertTriangle className="text-white" size={22} />

              </div>

            </div>

          </div>

          <div className="rounded-2xl border border-red-100 bg-linear-to-br from-red-50 to-white p-5">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Total Overdue Days
                </p>

                <h3 className="text-3xl font-bold text-red-500 mt-1">
                  {overdueSummary.totalDays}
                </h3>

              </div>

              <div className="w-12 h-12 rounded-xl bg-red-500 flex items-center justify-center">

                <Clock3 className="text-white" size={22} />

              </div>

            </div>

          </div>

          <div className="rounded-2xl border border-purple-100 bg-linear-to-br from-purple-50 to-white p-5">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Estimated Fine
                </p>

                <h3 className="text-3xl font-bold text-purple-600 mt-1">
                  ₹{overdueSummary.estimatedFine}
                </h3>

              </div>

              <div className="w-12 h-12 rounded-xl bg-purple-500 flex items-center justify-center">

                <IndianRupee className="text-white" size={22} />

              </div>

            </div>

          </div>

        </div>

      )}

      <div className="overflow-x-auto rounded-2xl border border-gray-100">

        <table className="w-full border-collapse">

          {activeTab === "damage" ? (

            <>

              <thead>

                <tr className="bg-gray-50 text-gray-700 text-sm">

                  <th className="text-left px-5 py-4">
                    Book
                  </th>

                  <th className="text-left px-5 py-4">
                    Severity
                  </th>

                  <th className="text-left px-5 py-4">
                    Fine
                  </th>

                  <th className="text-left px-5 py-4">
                    Date
                  </th>

                  <th className="text-left px-5 py-4">
                    Remarks
                  </th>

                </tr>

              </thead>

              <tbody>

                {damageHistory.length > 0 ? (

                  damageHistory.map(
                    (item: DamageHistory) => (

                      <tr
                        key={item.id}
                        className="border-t border-gray-100 hover:bg-gray-50 transition"
                      >

                        <td className="px-5 py-4 font-semibold text-gray-800">
                          {item.bookTitle}
                        </td>

                        <td className="px-5 py-4">

                          <span
                            className={`px-3 py-1.5 rounded-full text-xs font-bold ${
                              item.condition === "Lost"
                                ? "bg-red-100 text-red-600"
                                : "bg-orange-100 text-orange-600"
                            }`}
                          >
                            {item.condition}
                          </span>

                        </td>

                        <td className="px-5 py-4 font-semibold text-purple-600">
                          ₹{item.fine}
                        </td>

                        <td className="px-5 py-4 text-gray-600">
                          {new Date(
                            item.date
                          ).toLocaleDateString()}
                        </td>

                        <td className="px-5 py-4 text-sm text-gray-500">
                          {item.remarks || "-"}
                        </td>

                      </tr>

                    )
                  )

                ) : (

                  <tr>

                    <td
                      colSpan={5}
                      className="text-center py-14"
                    >

                      <div className="flex flex-col items-center gap-3">

                        <BookX
                          size={42}
                          className="text-gray-300"
                        />

                        <p className="text-gray-500 font-medium">
                          No damaged or lost history found
                        </p>

                      </div>

                    </td>

                  </tr>

                )}

              </tbody>

            </>

          ) : (

            <>

              <thead>

                <tr className="bg-gray-50 text-gray-700 text-sm">

                  <th className="text-left px-5 py-4">
                    Book
                  </th>

                  <th className="text-left px-5 py-4">
                    Issue ID
                  </th>

                  <th className="text-left px-5 py-4">
                    Due Date
                  </th>

                  <th className="text-left px-5 py-4">
                    Risk Level
                  </th>

                  <th className="text-left px-5 py-4">
                    Estimated Fine
                  </th>

                </tr>

              </thead>

              <tbody>

                {overdueBooks.length > 0 ? (

                  overdueBooks.map((item: any) => {

                    const fine = item.overDue * 10;

                    const riskLevel =
                      item.overDue >= 15
                        ? "High Risk"
                        : item.overDue >= 7
                        ? "Medium Risk"
                        : "Low Risk";

                    return (

                      <tr
                        key={item._id}
                        className="border-t border-gray-100 hover:bg-orange-50 transition"
                      >

                        <td className="px-5 py-4 text-gray-700">
                          {item?.bookId?.title}
                        </td>

                        <td className="px-5 py-4 font-semibold text-gray-800">
                          {item.issueId}
                        </td>

                        <td className="px-5 py-4 text-gray-600">
                          {new Date(
                            item.dueDate
                          ).toLocaleDateString()}
                        </td>

                        <td className="px-5 py-4">

                          <span
                            className={`px-3 py-1.5 rounded-full text-xs font-bold ${
                              riskLevel === "High Risk"
                                ? "bg-red-100 text-red-600"
                                : riskLevel === "Medium Risk"
                                ? "bg-orange-100 text-orange-600"
                                : "bg-green-100 text-green-600"
                            }`}
                          >
                            {riskLevel}
                          </span>

                        </td>

                        <td className="px-5 py-4 font-semibold text-purple-600">
                          ₹{fine}
                        </td>

                      </tr>

                    );
                  })

                ) : (

                  <tr>

                    <td
                      colSpan={5}
                      className="text-center py-14"
                    >

                      <div className="flex flex-col items-center gap-3">

                        <AlertTriangle
                          size={42}
                          className="text-gray-300"
                        />

                        <p className="text-gray-500 font-medium">
                          No overdue books found
                        </p>

                      </div>

                    </td>

                  </tr>

                )}

              </tbody>

            </>

          )}

        </table>

      </div>

    </div>

  );
};

export default DamagedHistoryTable;