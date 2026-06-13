type BookCardProps = {
  title: string;
  author: string;
  year: number | string;
};

export default function BookCard({
  title,
  author,
  year,
}: BookCardProps) {
  return (
    <article>
      <h2>{title}</h2>
      <p>{author}</p>
      <p>{year}</p>
    </article>
  );
}