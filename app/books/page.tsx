import SearchForm from "@/components/SearchForm";
import { searchBooks } from "@/lib/openlibrary";
import SearchResult from "@/components/SearchResult";

type BooksPageProps = {
  searchParams: Promise<{
    q?: string;
  }>;
};

export default async function BooksPage({ searchParams }: BooksPageProps) {
  const params = await searchParams;
  const q = params.q || "";
  const result = q ? await searchBooks(q) : null;
  console.log(result?.docs);

  return (
    <main>
      <h1>Books...</h1>
      <SearchForm></SearchForm>
      <p>Sökord: {q}</p>
      {result && <SearchResult books={result.docs} />}
    </main>
  );
}