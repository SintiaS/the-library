"use client";
import { deleteBook } from "@/app/reading-list/action";

type RemoveBookProps = {
  id: string;
};

export default function RemoveBook({ id }: RemoveBookProps) {

  return (
    <div>
      <button
        onClick={async () => {
          await deleteBook(id);
          alert("Boken har tagits bort från läslistan.");
        }}
        className="mt-2 rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
      >
        Ta bort
      </button>
    </div>
  );
}