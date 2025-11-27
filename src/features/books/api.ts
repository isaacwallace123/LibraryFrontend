import api from "@shared/lib/api";

import type { Book } from "@features/books/types/book";

export async function getBooks(): Promise<Book[]> {
  const res = await api.get("/v1/books");
  return res.data;
}

export async function getBook(id: number): Promise<Book> {
  const res = await api.get(`/v1/books/${id}`);
  return res.data;
}
