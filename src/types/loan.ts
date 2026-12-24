// Stored as "days ago" instead of real dates so the data doesn't look old
export interface LoanSeed {
  id: string;
  bookId: string;
  borrower: string;
  borrowedDaysAgo: number;
  returnedDaysAgo: number | null;
}

export interface Loan {
  id: string;
  bookId: string;
  borrower: string;
  borrowedOn: string;
  dueOn: string;
  returnedOn: string | null; // returnedOn is null while the book is still on loan.
}