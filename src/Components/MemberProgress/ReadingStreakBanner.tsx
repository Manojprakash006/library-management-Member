import { Flame, Trophy, CalendarDays,ArrowUpRight } from "lucide-react";
import { useAppSelector } from "../../store/hooks";

const ReadingStreakBanner = () => {

  const { achievements } = useAppSelector( (state: any) => state.myProgress );

  const currentStreak = achievements?.readingStreak || 0;
  const longestStreak = achievements?.longestStreak || 0;
  const nextRewardTarget = achievements?.nextRewardTarget || 60;
  const extraRenewals = achievements?.extraRenewals || 0;
  const rewardUnlocked = achievements?.rewardUnlocked || false;
  const remainingDays = Math.max( nextRewardTarget - currentStreak, 0);

  const progress = Math.min( (currentStreak / nextRewardTarget) * 100, 100);

  return (
    <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-orange-500 via-red-500 to-pink-500 p-6 shadow-xl">

      <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

      <div className="relative z-10">

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md">
                <Flame className="text-white" size={32} />
              </div>

              <div>
                <h2 className="text-white text-3xl font-bold">
                  {currentStreak} Day Reading Streak
                </h2>

                <p className="text-orange-100 mt-1">
                  You're building an amazing reading habit
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-5">

              <div className="bg-white/15 backdrop-blur-md rounded-2xl px-4 py-3 min-w-40">
                <div className="flex items-center gap-2 text-orange-100 text-sm">
                  <Trophy size={18} />
                  Longest Streak
                </div>

                <h3 className="text-2xl font-bold text-white mt-1">
                  {longestStreak} Days
                </h3>
              </div>

              <div className="bg-white/15 backdrop-blur-md rounded-2xl px-4 py-3 min-w-45">
                <div className="flex items-center gap-2 text-orange-100 text-sm">
                  <CalendarDays size={18} />
                  Next Reward
                </div>

                <h3 className="text-xl font-bold text-white mt-1">
                  {remainingDays} Days Left
                </h3>
              </div>

            </div>
          </div>

          <div className="bg-white/15 backdrop-blur-md rounded-3xl p-5 w-full lg:w-85 border border-white/20">

            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold text-lg">
                Upcoming Reward
              </h3>

              <ArrowUpRight className="text-white" size={22} />
            </div>

            <div className="bg-white/10 rounded-2xl p-4">

              {rewardUnlocked ? (

                <>
                  <h2 className="text-2xl font-bold text-green-300 mb-2">
                    Reward Unlocked 🎉
                  </h2>

                  <p className="text-orange-100 text-sm leading-relaxed">
                    You earned +{extraRenewals} extra renewal
                    limit for maintaining your reading streak.
                  </p>
                </>

              ) : (

                <>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    +1 Extra Renew Limit
                  </h2>

                  <p className="text-orange-100 text-sm leading-relaxed">
                    Complete a {nextRewardTarget}-day reading streak
                    to unlock an additional book renewal.
                  </p>
                </>

              )}

            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between text-sm text-orange-100 mb-2">
                <span>Progress</span>
                <span>{Math.min(currentStreak, nextRewardTarget)}/ {nextRewardTarget} Days</span>
              </div>

              <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default ReadingStreakBanner;