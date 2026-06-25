import { Trophy, Star, BookOpen, Flame, Medal, Target } from "lucide-react";
import { useAppSelector } from "../../store/hooks";
import { useMemo } from "react";

const AchievementSection = () => {

  const { achievements } = useAppSelector((state: any) => state.myProgress);
  
  const requests = useAppSelector((state) => state.recentRequests.data);
  const myRequestCount = requests.length;

  const achievementsData = [
    {
      title: "Book Explorer",
      description: `Requested ${myRequestCount} books`,
      icon: <BookOpen size={26} />,
      bg: "bg-blue-100",
      text: "text-blue-600",
    },

    {
      title: "Reading Streak",
      description: `${achievements?.readingStreak || 0} active reading days`,
      icon: <Flame size={26} />,
      bg: "bg-orange-100",
      text: "text-orange-600",
    },

    {
      title: "Top Reader",
      description: `Returned ${
        achievements?.returnedBooks || 0
      } books successfully`,
      icon: <Trophy size={26} />,
      bg: "bg-yellow-100",
      text: "text-yellow-600",
    },

    {
      title: "Responsible Member",
      description: achievements?.responsibleMember
        ? "No overdue books. Excellent record!"
        : `${achievements?.overdueBooksCount || 0} overdue books pending (Clear the dues)`,
      icon: <Star size={26} />,
      bg: achievements?.responsibleMember
        ? "bg-green-100"
        : "bg-red-100",
      text: achievements?.responsibleMember
        ? "text-green-600"
        : "text-red-600",
    },

    {
      title: "Goal Achiever",
      description: `${
        achievements?.monthlyCompleted || 0
      }/${achievements?.monthlyGoal || 5} books completed this month`,
      icon: <Target size={26} />,
      bg: "bg-purple-100",
      text: "text-purple-600",
    },

    {
      title: "Elite Reader",
      description: achievements?.eliteReader
        ? "Elite library member unlocked"
        : "Keep reading to unlock elite status",
      icon: <Medal size={26} />,
      bg: achievements?.eliteReader
        ? "bg-pink-100"
        : "bg-gray-100",
      text: achievements?.eliteReader
        ? "text-pink-600"
        : "text-gray-500",
    },
  ];

  return (
    <div className="rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-6">
        <Trophy className="text-yellow-500" size={28} />
        <h2 className="text-2xl font-bold text-gray-800">
          Achievements & Badges
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {achievementsData.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            <div
              className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${item.bg} ${item.text}`}
            >
              {item.icon}
            </div>

            <h3 className="text-lg font-bold text-gray-800 mb-2">
              {item.title}
            </h3>

            <p className="text-sm text-gray-500 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AchievementSection;