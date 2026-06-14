"use server";

import { connectDB } from "@/lib/mongodb";
import ReadingBook from "@/models/ReadingBook";

export async function addBookToReadingList(
  title: string,
  author: string,
  year: string,
  coverId?: number

) {
  await connectDB();

  await ReadingBook.create({
    title,
    author,
    year,
    coverId,
  });
}