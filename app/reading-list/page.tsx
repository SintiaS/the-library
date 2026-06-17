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
      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {books.map((book) => {
            const coverUrl = book.coverId
            ? `https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg`
            : "/images/placeholder-book.jpg";

          return (
          <article key={book._id.toString()} className="border rounded-lg p-4 shadow bg-white flex flex-col h-full items-center text-center">
          <h2 className="mt-2 min-h-14 font-bold flex items-center justify-center">{book.title}</h2>
            {coverUrl && (
              <div className="flex w-full justify-center">
                <Image
                  src={coverUrl}
                  alt={`Omslag för ${book.title}`}
                  width={160}
                  height={240}
                  className="w-40 mb-3"
                />
              </div>
            )}
            <div className="mt-1 space-y-1">
              <p>{book.author}</p>
              <p>{book.year}</p>
            </div>
            <div className="mt-auto pt-1">
              <RemoveBook id={book._id.toString()} />
            </div>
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