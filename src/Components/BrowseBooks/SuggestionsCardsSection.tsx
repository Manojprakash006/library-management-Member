import React, { useState, useEffect } from 'react';
import httpClient from '../../api/httpClient';
import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import { Book as BookIcon } from 'lucide-react';
import toast from 'react-hot-toast';

const SuggestionsCardsSection = () => {
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchSuggestions = async () => {
    setIsLoading(true);
    try {
      const response = await httpClient.get('/library/requests/suggestions');
      setSuggestions(response.data || response || []);
    } catch (error) {
      console.error("Failed to fetch suggestions:", error);
      toast.error("Failed to load suggestions");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSuggestions();
  }, []);

  const formattedDate = (data: string): string => { 
    return new Date(data).toLocaleDateString('en-GB').replace(/\//g, '-');
  };

  if (isLoading) {
    return <div className="p-10 text-center text-gray-400">Loading suggestions...</div>;
  }

  if (suggestions.length === 0) {
    return (
      <div className="p-10 text-center text-gray-400 bg-gray-50 rounded-xl border border-dashed border-gray-200">
        No book suggestions found
      </div>
    );
  }

  return (
    <div className="space-y-4 pt-1">
      {suggestions.map((req) => (
        <div
          key={req._id}
          className="rounded-lg p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row justify-between items-start gap-4"
          style={{ background: BACKGROUND.lite_gray }}
        >
          <div className="w-full sm:w-auto">
            <div className="flex flex-wrap items-center mb-2 gap-4">
              <div className="p-2 bg-blue-50 rounded-lg">
                <BookIcon className="w-4 h-4 text-blue-600" />
              </div>
              <h3
                className="wrap-break-word"
                style={{ ...FONTS.section_head, color: COLORS.black1 }}
              >
                {req.title}
              </h3>
              <span
                className="px-3 py-1 rounded-full whitespace-nowrap text-xs font-bold uppercase"
                style={{
                  color:
                    req.status === "Approved" ? "#00A63E" : 
                    req.status === "Rejected" ? "#842029" : 
                    req.status === "Procured" ? "#0066FF" : "#894B00",
                  background:
                    req.status === "Approved" ? "#CBF9DD" : 
                    req.status === "Rejected" ? "#F8D7DA" : 
                    req.status === "Procured" ? "#E0E7FF" : "#FEF9C2",
                }}
              >
                {req.status}
              </span>
            </div>
            
            <p className="text-xs text-gray-500 mt-1 mb-3" style={{ ...FONTS.section_column2, color: COLORS.sub_head }}>
              by {req.author}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-sm" style={{ ...FONTS.section_column1, color: COLORS.gray }}>
              <div className="flex items-center gap-4">
                <span>Suggestion ID:</span>
                <span style={{ ...FONTS.section_column2, color: COLORS.black1 }}>{req.suggestionId || req._id.slice(-6)}</span>
              </div>
              <div className="flex items-center gap-4">
                <span>Date:</span>
                <span style={{ ...FONTS.section_column2, color: COLORS.black1 }}>{formattedDate(req.createdAt)}</span>
              </div>
              <div className="flex items-center gap-4">
                <span>Category:</span>
                <span style={{ ...FONTS.section_column2, color: COLORS.black1 }}>{req.category || 'N/A'}</span>
              </div>
              {req.loggedBy && (
                <div className="flex items-center gap-4">
                  <span className="text-orange-600 font-bold">Log Source:</span>
                  <span className="px-2 py-0.5 bg-orange-100 text-orange-700 text-[10px] font-bold rounded uppercase">
                    Logged by Staff
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col items-end gap-2 w-full sm:w-auto self-center">
            {req.status === 'Pending' ? (
              <p className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded border border-amber-100">
                Awaiting Admin Review
              </p>
            ) : req.status === 'Approved' ? (
              <p className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded border border-green-100">
                Approved for Procurement
              </p>
            ) : req.status === 'Procured' ? (
              <p className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded border border-blue-100">
                Now Available in Library
              </p>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SuggestionsCardsSection;
