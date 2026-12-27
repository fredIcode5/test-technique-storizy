export interface Book {
  id: string | null; // null = nouveau livre
  title: string;
  authors: string[];
  addedDate: string | null; // remplie par le backend
}
