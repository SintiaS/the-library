import { connectDB } from "@/lib/mongodb";
import ReadingBook from "@/models/ReadingBook";
import RemoveBook from "@/components/RemoveBook";
import Pagination from "@/components/Pagination";

type ReadingListPageProps = {
  searchParams: Promise<{
    page?: string;
  }>;
};

export default async function ReadingListPage({
  searchParams,
}: ReadingListPageProps) {
  await connectDB();

  const params = await searchParams;
  const page = Number(params.page) || 1;

  const numberOfBooks = await ReadingBook.countDocuments();

  const books = await ReadingBook.find()
    .skip((page - 1) * 10)
    .limit(10);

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
            className="w-40 mb-4"
              />
            )}
            <h2>{book.title}</h2>
            <p>{book.author}</p>
            <p>{book.year}</p>
            <RemoveBook id={book._id.toString()} />
          </article>
        )})}
      </section>

          <Pagination
            numberOfItems={numberOfBooks}
            page={page}
            href="/reading-list"
          />
    </main>
  );
}