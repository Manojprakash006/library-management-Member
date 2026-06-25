import { useState, useEffect, useRef, useMemo } from "react";
import { Search, User, Receipt, Download } from "lucide-react";
import { FONTS } from "../UiConstants";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../store/store";
import {
  clearPaymentsError,
  clearSuccessMessage,
} from "../store/slices/paymentsSlice";
import {
  fetchMemberFines,
  payMemberFine,
} from "../features/payments/thunks/paymentThunks";
import { fetchBrowseBooksData } from "../features/browseBooks/thunks/browseBooksThunk";
import type { Fine } from "../features/payments/services";
import Client from "../api";
import { toast } from "react-hot-toast";



const api = new Client();

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export const PaymentHistory = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { fines, isLoading, error, successMessage } = useSelector(
    (state: RootState) => state.payments,
  );
  const { footerStats } = useSelector((state: RootState) => state.member);
  const { books } = useSelector((state: RootState) => state.browseBooks);

  const currentMemberId = footerStats.memberId;
  const memId = footerStats.memId;

  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"pending" | "paid">("pending");
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const pendingFines = useMemo(
    () =>
      fines.filter(
        (f: Fine) => f.status === "pending" || f.status === "UNPAID",
      ),
    [fines],
  );
  const paidFines = useMemo(
    () =>
      fines.filter(
        (f: Fine) =>
          f.status === "paid" || f.status === "PAID" || f.status === "SUCCESS",
      ),
    [fines],
  );
  const displayedFines = activeTab === "pending" ? pendingFines : paidFines;

  const selectedMemberFines = pendingFines;
  const selectedMemberPaidFines = paidFines;

  const totalPendingAmount = useMemo(
    () =>
      selectedMemberFines.reduce((sum: number, f: Fine) => sum + f.amount, 0),
    [selectedMemberFines],
  );

  const lastFetchRef = useRef<string | null>(null);

  useEffect(() => {
    if (currentMemberId && lastFetchRef.current !== currentMemberId) {
      dispatch(fetchMemberFines(currentMemberId));
      lastFetchRef.current = currentMemberId;
    }
    return () => {
      // Only clear if component is actually unmounting or member changes
      // dispatch(clearFines());
    };
  }, [dispatch, currentMemberId]);

  useEffect(() => {
    if (!books || books.length === 0) {
      dispatch(fetchBrowseBooksData());
    }
  }, [dispatch, books]);

  const booksMap = useMemo(() => {
    const map: Record<string, string> = {};
    if (books && Array.isArray(books)) {
      books.forEach((b: any) => {
        map[b._id || b.id] = b.title;
      });
    }
    return map;
  }, [books]);

  const handleProcessRazorpay = async () => {
    if (!currentMemberId || selectedMemberFines.length === 0) return;

    const fine = selectedMemberFines[0];
    if (!fine) return; 

    try {
      const res = await loadRazorpayScript();
      if (!res) {
        toast.error("Razorpay SDK failed to load. Are you online?");
        return;
      }

      const fineId = fine._id || fine.id;

      const response = await api.member.payments.createOrder(fineId || "");

      const orderData = response.data?.data || response.data;
      const { orderId, amount, currency } = orderData;

      if (!orderId) {
        throw new Error("Order ID not found in backend response");
      }

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: amount,
        currency: currency,
        name: "Library Management System",
        description: `Fine Payment: ${fine.reason}`,
        image: "https://cdn-icons-png.flaticon.com/512/2232/2232688.png",
        order_id: orderId,
        handler: async (paymentResponse: any) => {
          try {
            await dispatch(
              payMemberFine({
                fineId: fineId || "",
                data: {
                  razorpayOrderId: paymentResponse.razorpay_order_id,
                  razorpayPaymentId: paymentResponse.razorpay_payment_id,
                  signature: paymentResponse.razorpay_signature,
                },
              }),
            ).unwrap();

            toast.success("Payment settled successfully!");
            // Re-fetch fines after successful payment verification
            if (currentMemberId) {
              dispatch(fetchMemberFines(currentMemberId));
            }
          } catch (verifyError: any) {
            console.error("Backend Verification Failed:", verifyError);
            toast.error(
              "Payment successful but verification failed: " +
                (verifyError || "Unknown error"),
            );
          }
        },
        prefill: {
          name: footerStats.name,
          email: footerStats.email || "test@example.com",
          contact: footerStats.phone || "9876543210",
        },
        notes: {
          fineId: fineId,
          memberId: currentMemberId,
        },
        theme: {
          color: "#2563EB",
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.on("payment.failed", function (response: any) {
        console.error("Payment Failed Event:", response.error);
        alert("Payment Failed: " + response.error.description);
      });
      rzp.open();
    } catch (err: any) {
      console.error("Checkout Error:", err);
      toast.error(err.message || "Failed to initiate payment.");
    }
  };

  const handleDownloadInvoice = async (id: string) => {
    try {
      setDownloadingId(id);
      const response = await fetch(`http://localhost:3000/library/payments/fines/${id}/pdf`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        }
      });
      
      if (!response.ok) throw new Error('Failed to download invoice');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Invoice_${id.slice(-6).toUpperCase()}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast.success("Invoice downloaded successfully");
    } catch (err) {
      console.error('Download error:', err);
      toast.error("Failed to download invoice");
    } finally {
      setDownloadingId(null);
    }
  };

  const getStatusDisplay = (status: string) => {
    if (status === "pending" || status === "UNPAID")
      return { text: "Unpaid", className: "bg-orange-100 text-orange-700" };
    if (status === "paid" || status === "PAID" || status === "SUCCESS")
      return { text: "Paid", className: "bg-green-100 text-green-700" };
    return { text: status, className: "bg-gray-100 text-gray-700" };
  };

  return (
    <div className="p-6 min-h-screen">
      <div className="bg-white rounded-xl shadow-sm p-4 px-6 mb-6 flex items-center justify-between border border-[#0000001A]">
        <h1
          className="text-xl font-bold text-gray-800"
          style={{ ...FONTS.page_heading }}
        >
          Fine & Payment History
        </h1>
        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={16} className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search history..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 w-64 transition-all"
            />
          </div>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex justify-between items-center">
          <span className="text-red-600 text-sm">{error}</span>
          <button
            onClick={() => dispatch(clearPaymentsError())}
            className="text-red-600 text-xs underline"
          >
            Dismiss
          </button>
        </div>
      )}
      {successMessage && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 flex justify-between items-center">
          <span className="text-green-600 text-sm">{successMessage}</span>
          <button
            onClick={() => dispatch(clearSuccessMessage())}
            className="text-green-600 text-xs underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm p-4 border border-[#0000001A]">
          <p className="text-sm text-gray-500">Total Records</p>
          <p className="text-2xl font-bold text-gray-800">{fines.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-[#0000001A]">
          <p className="text-sm text-gray-500">Unpaid Fines</p>
          <p className="text-2xl font-bold text-orange-600">
            {pendingFines.length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-[#0000001A]">
          <p className="text-sm text-gray-500">Pending Amount</p>
          <p className="text-2xl font-bold text-red-600">
            ₹{totalPendingAmount.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-[#0000001A] lg:col-span-2">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
            <div>
              <h2
                className="font-semibold text-gray-800 text-lg mb-1"
                style={{ ...FONTS.page_heading2 }}
              >
                {activeTab === "pending" ? "Pending Fines" : "Payment History"}
              </h2>
              <p className="text-sm text-gray-500">
                {activeTab === "pending"
                  ? "Settle your outstanding dues here"
                  : "History of all your past payments"}
              </p>
            </div>
            <div className="flex bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setActiveTab("pending")}
                className={`px-4 py-1.5 text-xs font-medium cursor-pointer rounded-md transition ${activeTab === "pending" ? "bg-white text-blue-600 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
              >
                Pending ({pendingFines.length})
              </button>
              <button
                onClick={() => setActiveTab("paid")}
                className={`px-4 py-1.5 text-xs font-medium rounded-md cursor-pointer transition ${activeTab === "paid" ? "bg-white text-green-600 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
              >
                Paid ({paidFines.length})
              </button>
            </div>
          </div>

          <div className="overflow-x-auto w-full max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 bg-white z-10 shadow-sm">
                <tr className="border-b border-gray-100">
                  <th className="pb-3 text-sm font-medium text-gray-500">
                    Book
                  </th>
                  <th className="pb-3 text-sm font-medium text-gray-500">
                    Reason
                  </th>
                  <th className="pb-3 text-sm font-medium text-gray-500 text-right">
                    Amount
                  </th>
                  <th className="pb-3 text-sm font-medium text-gray-500 pl-6">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="py-12 text-center text-sm text-gray-400"
                    >
                      <div className="animate-pulse flex justify-center">
                        <div className="h-8 w-8 bg-gray-200 rounded-full"></div>
                      </div>
                      <p className="mt-4">Loading fines...</p>
                    </td>
                  </tr>
                ) : displayedFines.length > 0 ? (
                  displayedFines.map((fine: Fine) => {
                    const status = getStatusDisplay(fine.status);
                    return (
                      <tr
                        key={fine._id || fine.id}
                        className="border-b border-gray-50 hover:bg-gray-50/50 transition"
                      >
                        <td className="py-4">
                          <div className="text-sm text-gray-800 font-medium">
                            {booksMap[fine.bookId || ""] || fine.bookId || "Miscellaneous"}
                          </div>
                          <div className="text-[10px] text-gray-400 font-mono">
                            {fine.fineId || (fine._id || fine.id || "").slice(-6).toUpperCase()}
                          </div>
                        </td>
                        <td className="py-4 text-sm text-gray-600">
                          {fine.reason}
                        </td>
                        <td className="py-4 text-sm text-gray-800 font-bold text-right">
                          ₹{fine.amount.toFixed(2)}
                        </td>
                        <td className="py-4 pl-6">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${status.className}`}
                          >
                            {status.text}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="py-12 text-center text-sm text-gray-400 bg-gray-50/50 rounded-lg"
                    >
                      {activeTab === "pending"
                        ? "No pending fines. Good job!"
                        : "No payment history found."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Panel: Payment Form */}
        <div className="flex flex-col">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-[#0000001A] h-full flex flex-col">
            <h2
              className="font-semibold text-gray-800 text-lg mb-6"
              style={{ ...FONTS.page_heading2 }}
            >
              Checkout
            </h2>

            <div className="animate-in fade-in duration-300 flex-1 flex flex-col">
              <div
                className={`mb-6 border rounded-xl p-4 bg-blue-50 border-blue-100`}
              >
                <div className="flex gap-2 font-medium text-base mb-1 text-blue-900">
                  <User size={18} className="text-blue-600 shrink-0 mt-1" />

                  <div className="flex flex-col min-w-0">
                    <span className="break-word">
                      {footerStats.name || "Member"}
                    </span>

                    <span className="opacity-60 font-normal text-xs break-all">
                      ({memId})
                    </span>
                  </div>
                </div>
                <div className="text-xs ml-6 text-blue-700/80">
                  {footerStats.email}{" "}
                  {footerStats.phone && `• ${footerStats.phone}`}
                </div>
              </div>

              {activeTab === "pending" ? (
                <>
                  <div className="flex-1">
                    <h3 className="text-sm font-medium text-gray-500 mb-1">
                      Total Outstanding
                    </h3>
                    <div className="text-4xl font-bold text-red-500 mb-6 tracking-tight">
                      ₹{totalPendingAmount.toFixed(2)}
                    </div>

                    {selectedMemberFines.length > 0 ? (
                      <div className="border border-[#0000001A] rounded-xl p-5 bg-gray-50/50">
                        <div className="flex items-center gap-3 mb-6 p-3 bg-white rounded-lg border border-gray-100">
                          <div className="bg-blue-100 p-2 rounded-md">
                            <Receipt size={20} className="text-blue-600" />
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                              Payment Method
                            </p>
                            <p className="text-sm font-bold text-gray-800">
                              Razorpay Secure Checkout
                            </p>
                          </div>
                        </div>
                        <p className="text-[11px] text-gray-500 mb-4 px-1">
                          By clicking the button below, you will be redirected
                          to the secure Razorpay payment gateway to complete
                          your transaction.
                        </p>
              <button
                          onClick={handleProcessRazorpay}
                          disabled={isLoading || totalPendingAmount === 0}
                          className="w-full cursor-pointer py-4 rounded-xl text-white text-base font-bold transition hover:shadow-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center bg-blue-600 shadow-sm"
                        >
                          {isLoading ? (
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                              <span>Processing...</span>
                            </div>
                          ) : (
                            `Pay Now ₹${totalPendingAmount.toFixed(2)}`
                          )}
                        </button>

                        <div className="mt-4 flex justify-center items-center gap-2 opacity-40">
                          <img
                            src="https://admin.razorpay.com/build/browser/static/razorpay-logo.5f9f9b9f.svg"
                            alt="Razorpay"
                            className="h-4"
                          />
                          <span className="text-[10px] font-medium text-gray-600">
                            Secure Payments
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-4 opacity-70">
                        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-4">
                          <Receipt size={40} className="text-green-500" />
                        </div>
                        <h3 className="text-gray-800 font-bold text-lg mb-1">
                          All Clear!
                        </h3>
                        <p className="text-sm text-gray-500">
                          You don't have any pending fines at the moment.
                        </p>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-sm font-medium text-gray-500 mb-3">
                    Recent Payments ({selectedMemberPaidFines.length})
                  </h3>
                  <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1 custom-scrollbar">
                    {selectedMemberPaidFines.length > 0 ? (
                      selectedMemberPaidFines.map((fine: Fine) => (
                        <div
                          key={fine._id || fine.id}
                          className="border border-[#0000001A] rounded-xl p-4 bg-white shadow-sm hover:border-green-200 transition"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <p className="font-semibold text-gray-800 text-sm">
                                {fine.reason}
                              </p>
                              <p className="text-[9px] text-gray-400 font-mono">
                                {fine.fineId || (fine._id || fine.id || "").slice(-6).toUpperCase()}
                              </p>
                            </div>
                            <span className="text-green-600 font-bold">
                              ₹{fine.amount.toFixed(2)}
                            </span>
                          </div>
                          <div className="flex justify-between items-center text-[10px] mt-2">
                            <span className="text-green-700 bg-green-50 px-2 py-0.5 rounded-full border border-green-100 font-medium">
                              {fine.paymentMethod || "RAZORPAY"}
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="text-gray-400">
                                {fine.createdAt
                                  ? new Date(fine.createdAt).toLocaleDateString()
                                  : "Paid"}
                              </span>
                              <button
                                onClick={() => handleDownloadInvoice(fine._id || fine.id || '')}
                                disabled={downloadingId === (fine._id || fine.id)}
                                className="p-1 hover:bg-gray-100 rounded text-blue-600 transition disabled:opacity-50"
                                title="Download PDF"
                              >
                                {downloadingId === (fine._id || fine.id) ? (
                                  <div className="w-3.5 h-3.5 border-2 border-blue-600/30 border-t-blue-600 rounded-full animate-spin"></div>
                                ) : (
                                  <Download size={14} />
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-center py-12 text-gray-400 text-sm italic">
                        No payment history found
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentHistory;
