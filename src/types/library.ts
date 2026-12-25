import type { Book } from "./book";
import type { Loan } from "./loan";

// Everything the library holds: all the books and all the loans
export interface Library {
  books: Book[]; // Book[] means a list of books
  loans: Loan[];
}