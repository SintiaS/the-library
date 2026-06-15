import AddBook from "@/components/AddBook";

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
    <article className="mb-6 max-w-xs border rounded-lg p-4 shadow bg-white">
    {coverUrl && (<img src={coverUrl} alt={`Omslag för ${title}`} className="w-40 mb-3" />
        )}
      <h2 className="font-bold mt-2">{title}</h2>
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
