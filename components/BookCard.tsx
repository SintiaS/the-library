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
    <article className="mb-6 max-w-xs border rounded-lg p-4 shadow bg-white">
    <h2 className="font-bold mt-2">{title}</h2>
    {coverUrl && (<Image src={coverUrl} alt={`Omslag för ${title}`} width={160}
    height={240} className="w-40 mb-3" />
        )}
      <p>{author}</p>
      <p>{year}</p>
      <AddBook
        title={title}
        author={author}
        year={year.toString()}
        coverId={coverId}
        />
    </article>
  );
}
