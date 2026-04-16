
export interface BookInfo {
  title: string;
  author: string;
  category: string;
  isbn?: string;
  price?: number;
  [key: string]: any; 
  rating: number;
}







export interface Book {
  bookId: any;
  _id: string;
  rackNumber: string;
  quantity: number;
  title: string;
  author: string;
  category: string;
  rack: string;
  available: number;
  rating: number;
  isFavourite?: boolean; 
};




