export async function searchBooks(query: string) {
 const response = await fetch(
    `https://openlibrary.org/search.json?q=${query}&limit=10`
  );

  return await response.json();
}
