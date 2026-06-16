"use server";

import { connectDB } from "@/lib/mongodb";
import ReadingBook from "@/models/ReadingBook";

export async function addBookToReadingList(
  title: string,
  author: string,
  year: string,
  coverId?: number

) {
  if (!title || !author || !year) {
  throw new Error("Ogiltig bokdata");
}

  await connectDB();

  await ReadingBook.create({
    title,
    author,
    year,
    coverId,
  });
}