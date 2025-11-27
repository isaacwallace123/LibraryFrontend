export interface Book {
  bookId: string;
  title: string;
  author: string;
  genre: string;
  copiesAvailable: number;
  imageUrl: string;
  links: Array<{
    rel: string;
    href: string;
  }>;
}
