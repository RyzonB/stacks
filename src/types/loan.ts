// One loan: who borrowed which book, and when it is due back
export interface Loan {
  id: string;
  bookId: string; // matches the id of a book in books.json
  borrower: string;
  dueDate: string; // written as year-month-day, like "2026-12-10"
  returned: boolean; // false while the book is still on loan
}