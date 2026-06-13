export default function SearchForm() {
  return (
    <form action="/books" method="GET">
      <input
        type="text"
        name="q"
        placeholder="Sök efter en bok"
      />

      <button type="submit">Sök</button>
    </form>
  );
}