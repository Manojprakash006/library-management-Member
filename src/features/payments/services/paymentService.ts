import Client from "../../../api";

const api = new Client();

export const getMemberFinesApi = async (memberId: string) => {
  return await api.member.payments.getFines(memberId);
};

export const verifyPaymentApi = async (data: any) => {
  return await api.member.payments.verifyPayment(data);
};

export const createRazorpayOrderApi = async (fineId: string) => {
  return await api.member.payments.createOrder(fineId);
};
