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
    <>
      <h1 className="pt-5 pl-20 text-3xl font-bold mb-8 text-black">Sök efter böcker</h1>
      <div className="mx-auto mt-8 max-w-7xl rounded-xl bg-white/75 backdrop-blur-sm">
      <SearchForm></SearchForm>
      
     {result && result.docs.length > 0 && (

  <SearchResult books={result.docs} />

)}

    {result && result.docs.length === 0 && (
      <p className="py-8 text-xl font-semibold text-orange-700">
        Ingen bok hittades.
        <br />
        Prova att söka på en annan titel eller författare.
      </p>
    )}
      {result && (
      <Pagination
        numberOfItems={result.numFound}
        page={page}
        href={`/books?q=${q}`}
      />
    )}
    </div>
    </>
  );
}