import React, { useState } from 'react';
import close from "../../assets/close.png";
import send from "../../assets/send.png";
import toast from "react-hot-toast";
import httpClient from "../../api/httpClient";
import { jwtDecode } from "jwt-decode";

interface Props {
  onClose: () => void;
  onSuccess: () => void;
}

const SuggestBookPopup = ({ onClose, onSuccess }: Props) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: '',
    remarks: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.author) {
      toast.error("Title and Author are required");
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      if (!token) throw new Error("No token found");
      const decoded: any = jwtDecode(token);
      const memberId = decoded.userId;

      await httpClient.post('/library/requests/suggestions', {
        ...formData,
        memberId
      });

      toast.success("Suggestion submitted successfully!");
      onSuccess();
      onClose();
    } catch (error: any) {
      console.error("Failed to submit suggestion:", error);
      toast.error(error.response?.data?.message || "Failed to submit suggestion");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="w-[95%] max-w-lg rounded-2xl bg-white shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-purple-50/30">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600 shadow-lg shadow-purple-200">
              <img src={send} alt="request" className="h-5 w-5 invert" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-800">Suggest a Book</h2>
              <p className="text-xs text-gray-500 font-medium italic">Help us grow our collection</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <img src={close} alt="close" className="w-4 h-4 opacity-50" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Book Title *</label>
            <input
              type="text"
              required
              className="w-full rounded-xl bg-gray-50 border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all"
              placeholder="e.g. The Great Gatsby"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Author Name *</label>
            <input
              type="text"
              required
              className="w-full rounded-xl bg-gray-50 border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all"
              placeholder="e.g. F. Scott Fitzgerald"
              value={formData.author}
              onChange={e => setFormData({ ...formData, author: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Category (Optional)</label>
            <input
              type="text"
              className="w-full rounded-xl bg-gray-50 border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all"
              placeholder="e.g. Fiction, History, Science"
              value={formData.category}
              onChange={e => setFormData({ ...formData, category: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Why do you want this book?</label>
            <textarea
              className="w-full rounded-xl bg-gray-50 border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all min-h-25 resize-none"
              placeholder="Tell us more about why we should add this book..."
              value={formData.remarks}
              onChange={e => setFormData({ ...formData, remarks: e.target.value })}
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-gray-200 py-3 text-sm font-bold text-gray-500 hover:bg-gray-50 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 rounded-xl bg-purple-600 py-3 text-sm font-bold text-white hover:bg-purple-700 shadow-lg shadow-purple-200 transition-all disabled:opacity-50 flex items-center justify-center"
            >
              {loading ? "Submitting..." : "Submit Suggestion"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SuggestBookPopup;
