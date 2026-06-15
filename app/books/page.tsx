import SearchForm from "@/components/SearchForm";
import { searchBooks } from "@/lib/openlibrary";
import SearchResult from "@/components/SearchResult";
import Pagination from "@/components/Pagination";

type BooksPageProps = {
  searchParams: Promise<{
    q?: string;
    page?: string;
    
  }>;
};



export default async function BooksPage({ searchParams }: BooksPageProps) {
  const params = await searchParams;
  const q = params.q || "";
  const page = Number(params.page) || 1;
  const result = q ? await searchBooks(q, page) : null;

  return (
    <main>
      <h1>Books...</h1>
      <SearchForm></SearchForm>
      <p>Sökord: {q}</p>
      {result && <SearchResult books={result.docs} />}
      {result && (
      <Pagination
        numberOfItems={result.numFound}
        page={page}
        href={`/books?q=${q}`}
      />
    )}
    </main>
  );
}