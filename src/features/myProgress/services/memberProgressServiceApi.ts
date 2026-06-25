import Client from "../../../api";

const api = new Client();

export const memberProgressServiceApi = {

  getSummaryCards: async (memberId: string) => {
    const response = await api.member.myProgress.getSummaryCards(memberId);

    return response.data;
  },

  getDamageHistory: async (memberId: string) => {
    const response = await api.member.myProgress.damageHistory(memberId);

    return response.data;
  },

  getReadingActivityApi: async (memberId: string, year: number) => {
    const response = await api.member.myProgress.readingActivity(memberId, year);

    return response.data;
  },

  getFinePaymentsApi: async (memberId: string, year: number) => {
    const response = await api.member.myProgress.finePayments(memberId, year);

    return response.data;
  },

  getOverdueBooksApi: async (memberId: string) => {
    const response = await api.member.myProgress.overdueBooks(memberId);

    return response.data;
  },

  getAchievementsApi: async () => {
    const response = await api.member.myProgress.achievements();

    return response.data;
  }
};