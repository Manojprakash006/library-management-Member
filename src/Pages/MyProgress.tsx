import ProgressSummaryCard from '../Components/MemberProgress/ProgressSummaryCard'
import ReadingActivityChart from '../Components/MemberProgress/ReadingActivityCharts'
import FinePaymentChart from '../Components/MemberProgress/FinePaymentCharts'
import ReadingStatusPieChart from '../Components/MemberProgress/ReadingSttatusPieChart'
import DamagedHistoryTable from '../Components/MemberProgress/DamageHistoryTable'
import AchievementSection from '../Components/MemberProgress/AchievementSection'
import chart from "../assets/chartIcon.png";
import ReadingStreakBanner from '../Components/MemberProgress/ReadingStreakBanner'

export const MyProgress = () => {

  return (
    <div className='p-6 bg-gray-50 min-h-screen rounded-xl border border-gray-100 space-y-6'>

      <div className='flex items-center gap-3 bg-linear-to-r from-blue-500 to-indigo-600 
        rounded-2xl px-5 py-4 shadow-md'>
        <img
          src={chart}
          alt="Chart Icon"
          className='w-8 h-8 object-contain'
        />

        <div>
          <h1 className='text-3xl font-bold text-white'>
            My Progress
          </h1>

          <p className='text-blue-100 text-sm mt-1'>
            Track your reading journey, fines, achievements and activity.
          </p>
        </div>
      </div>

          <ProgressSummaryCard />

      <div className='grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch'>

        <div className='bg-white rounded-2xl transition-all duration-300 hover:shadow-lg shadow-sm border border-gray-100 p-2'>
          <ReadingStatusPieChart />
        </div>

        <div className='bg-white rounded-2xl transition-all duration-300 hover:shadow-lg shadow-sm border border-gray-100 p-2'>
          <DamagedHistoryTable />
        </div>

      </div>

      <div className='grid grid-cols-1 xl:grid-cols-2 gap-6 items-start'>

        <div className='bg-white rounded-2xl transition-all duration-300 hover:shadow-lg shadow-sm border border-gray-100 p-2 h-full'>
          <ReadingActivityChart />
        </div>

        <div className='bg-white rounded-2xl transition-all duration-300 hover:shadow-lg shadow-sm border border-gray-100 p-2 h-full'>
          <FinePaymentChart />
        </div>

      </div>

      <div className='bg-white rounded-2xl shadow-sm border border-gray-100 p-2'>
        <AchievementSection />
      </div>
       
      <ReadingStreakBanner />

    </div>
  )
}