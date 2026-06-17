import AddBook from "@/components/AddBook";
import Image from "next/image";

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
    : "/images/placeholder-book.jpg"; 

    return (
    <article className="mb-6 max-w-xs border rounded-lg p-4 shadow bg-white flex flex-col h-full items-center text-center">
    <h2 className="mt-2 min-h-14 font-bold flex items-center justify-center">{title}</h2>
    {coverUrl && (<Image src={coverUrl} alt={`Omslag för ${title}`} width={160}
    height={240} className="w-40 mb-3 self-center" />
        )}
      <div className="mt-1 space-y-1">
        <p>{author}</p>
        <p>{year}</p>
      </div>
      <div className="mt-auto pt-1">
        <AddBook
          title={title}
          author={author}
          year={year.toString()}
          coverId={coverId}
        />
      </div>
    </article>
  );
}
