import { connectDB } from "@/lib/mongodb";
import ReadingBook from "@/models/ReadingBook";
import RemoveBook from "@/components/RemoveBook";
import Pagination from "@/components/Pagination";
import Image from "next/image";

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
    <>
      <h1 className="pt-5 pl-20 text-3xl font-bold mb-8 text-black">Min läslista</h1>
      <div className="mx-auto mt-8 max-w-7xl rounded-xl bg-white/75 backdrop-blur-sm">
      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {books.map((book) => {
            const coverUrl = book.coverId
            ? `https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg`
            : null;

          return (
          <article key={book._id.toString()} className="border rounded-lg p-4 shadow bg-white">
          <h2 className="font-bold mt-2">{book.title}</h2>.
            {coverUrl && (
             <Image
            src={coverUrl}
            alt={`Omslag för ${book.title}`}
             width={160}
            height={240}
            className="w-40 mb-4"
              />
            )}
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
          </div>
    </>
  );
}