"use server";

import { connectDB } from "@/lib/mongodb";
import ReadingBook from "@/models/ReadingBook";
import { revalidatePath } from "next/cache";

export async function deleteBook(id: string) {
  await connectDB();

  await ReadingBook.findByIdAndDelete(id);

  revalidatePath("/reading-list");
}