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
    <article>
    {coverUrl && (<img src={coverUrl} alt={`Omslag för ${title}`} />
        )}
      <h2>{title}</h2>
      <p>{author}</p>
      <p>{year}</p>
    </article>
  );
}