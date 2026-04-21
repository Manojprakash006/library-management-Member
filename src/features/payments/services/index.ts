export interface Fine {
  _id?: string;
  id?: string;
  fineId?: string;
  memberId: string;
  memberName?: string;
  memberEmail?: string;
  memberPhone?: string;
  bookId?: string;
  amount: number;
  reason: string;
  status: 'pending' | 'paid' | 'UNPAID' | 'PAID' | 'SUCCESS';
  paymentMethod?: string;
  referenceId?: string;
  createdAt?: string;
}

export interface PaymentData {
  paymentMethod: 'RAZORPAY';
  referenceId?: string;
}
