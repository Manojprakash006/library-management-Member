export interface Request {
  _id: string;
  bookId: {
    title: string;
    author: string;
  };
  requestId: string;
  createdAt: string;
  status: string;
  priority: string;
}
