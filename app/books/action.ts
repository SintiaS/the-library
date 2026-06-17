"use server";

import { connectDB } from "@/lib/mongodb";
import ReadingBook from "@/models/ReadingBook";

export async function addBookToReadingList(
  title: string,
  author: string,
  year: string,
  coverId?: number

) {
  if (!title.trim() || !author.trim() || !year.trim()) {
    throw new Error("Titel, författare och år måste finnas.");
  }

  if (year !== "Okänt år" && !/^\d{4}$/.test(year)) {
    throw new Error("Ogiltigt årtal.");
  }

  if (coverId !== undefined && typeof coverId !== "number") {
    throw new Error("Ogiltigt omslags-id.");
  }

  try {
  await connectDB();

  await ReadingBook.create({
    title: title.trim(),
    author: author.trim(),
    year: year.trim(),
    coverId,
  });
} catch {
  throw new Error("Kunde inte lägga till boken i läslistan.");
  }
}
