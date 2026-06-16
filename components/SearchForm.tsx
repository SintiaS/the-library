export default function SearchForm() {
  return (
    <form action="/books" method="GET" className="flex w-full items-center gap-4 mb-10">
      <input
        type="text"
        name="q"
        placeholder="Ange titel, författare eller årtal"
        className="flex-1 rounded-lg border-2 border-blue-900 bg-white px-5 py-2 text-xl shadow-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-300"
      />
      <button type="submit"
      className="mt-2 rounded bg-blue-800 px-12 py-1.5 text-white hover:bg-gray-400 text-xl"
      >Sök</button>
    </form>
  );
}