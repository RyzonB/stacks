// The genres a book is allowed to have
export type Genre =
  | "Fiction"
  | "Sci-Fi"
  | "Fantasy"
  | "Mystery"
  | "Biography"
  | "History"
  | "Technology"
  | "Non-Fiction";

// The same genres as a list, so we can loop over them to fill a dropdown later
export const GENRES: Genre[] = [
  "Fiction",
  "Sci-Fi",
  "Fantasy",
  "Mystery",
  "Biography",
  "History",
  "Technology",
  "Non-Fiction",
];

// The details a user types into the book form. There is no id
export interface BookInput {
  title: string;
  author: string;
  isbn: string;
  genre: Genre;
  publishedYear: number;
  totalCopies: number;
}

// A saved book has all the form details plus an id.
export interface Book extends BookInput {
  id: string;
}