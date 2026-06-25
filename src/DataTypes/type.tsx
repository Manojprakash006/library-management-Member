import type { ReactNode } from "react";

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
  bookType: string;
  isbn: ReactNode;
  description: ReactNode;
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
  issueId: string;
  renewCount: number;
};




