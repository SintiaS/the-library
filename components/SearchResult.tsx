type Book = {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
};

type SearchResultProps = {
  books: Book[];
};

export default function SearchResult({ books }: SearchResultProps) {
  return (
    <section>
      {books.map((book) => (
        <article key={book.key}>
          <h2>{book.title}</h2>
          <p>{book.author_name?.[0] || "Okänd författare"}</p>
          <p>{book.first_publish_year || "Okänt år"}</p>
        </article>
      ))}
    </section>
  );
}