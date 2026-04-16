
export interface BookRequest {
  _id: string;
  requestId: string;
  requestType: string;
  requestDate: string;
  processedDate?: string;
  status: string;
  priority: string;
  createdAt?: string;
  updatedAt?: string;

  bookId: {
    title: string;
    author: string;
    price?: number;
    isbn?: string;
    category?: string;
    rackNumber?: string;
  };
}