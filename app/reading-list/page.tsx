import { connectDB } from "@/lib/mongodb";
import ReadingBook from "@/models/ReadingBook";


export default async function ReadingListPage() {
  await connectDB();
  const books = await ReadingBook.find();

  return (
    <main className="max-w-6xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">Läslista</h1>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {books.map((book) => {
            const coverUrl = book.coverId
            ? `https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg`
            : null;

          return (
          <article key={book._id.toString()} className="border rounded-lg p-4 shadow bg-white">
            {coverUrl && (
             <img
            src={coverUrl}
            alt={`Omslag för ${book.title}`}
              />
            )}
            <h2>{book.title}</h2>
            <p>{book.author}</p>
            <p>{book.year}</p>
          </article>
        )})}
      </section>
    </main>
  );
}