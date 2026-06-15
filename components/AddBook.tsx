"use client";

import { addBookToReadingList } from "@/app/books/action";

type AddBookProps = {
  title: string;
  author: string;
  year: string;
  coverId?: number;
};

export default function AddBook({
  title,
  author,
  year,
  coverId,
}: AddBookProps) {
  return (
    <button
      onClick={() => {
        addBookToReadingList(title, author, year, coverId);
      }}
      className="mt-2 rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
    >
      Lägg till i läslista
    </button>
  );
}