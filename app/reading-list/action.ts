"use server";

import { connectDB } from "@/lib/mongodb";
import ReadingBook from "@/models/ReadingBook";
import { revalidatePath } from "next/cache";
import mongoose from "mongoose";



export async function deleteBook(id: string) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Ogiltigt bok-id.");
   }

  try {
  await connectDB();

  await ReadingBook.findByIdAndDelete(id);

   revalidatePath("/reading-list");
  } catch {
    throw new Error("Kunde inte ta bort boken från läslistan.");
  }
}