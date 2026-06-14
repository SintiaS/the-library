import { addBookToReadingList } from "@/app/books/action";

type BookCardProps = {
  title: string;
  author: string;
  year: number | string;
  coverId?: number;
};


export default function BookCard({
  title,
  author,
  year,
  coverId
}: BookCardProps) {
    const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : null;
    

    return (
    <article className="mb-6 max-w-xs border p-4 shadow bg-white">
    {coverUrl && (<img src={coverUrl} alt={`Omslag för ${title}`} className="w-40 mb-3" />
        )}
      <h2 className="font-bold mt-2">{title}</h2>
      <p>{author}</p>
      <p>{year}</p>
     <form
        action={async () => {
          "use server";
          await addBookToReadingList(title, author, year.toString(), coverId);
        }}
      >
        <button
            type="submit"
            className="mt-2 rounded bg-blue-600 px-3 py-1 text-white"
        >
            Lägg till i läslista
        </button>
    </form>
    </article>
  );
}
