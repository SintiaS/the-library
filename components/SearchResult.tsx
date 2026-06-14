import BookCard from "@/components/BookCard";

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
    <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {books.map((book) => (
        <BookCard
    key={book.key}
    title={book.title}
    author={book.author_name?.[0] || "Okänd författare"}
    year={book.first_publish_year?.toString() || "Okänt år"}
    coverId={book.cover_i}
/>
      ))}
    </section>
  );
}