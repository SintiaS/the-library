export async function searchBooks(query: string, page:number) {
  try {
 const response = await fetch(
    `https://openlibrary.org/search.json?q=${query}&limit=10&page=${page}`
  );
    if (!response.ok) {
          return null;
        }

  return await response.json();
} catch {
    return null;
  }
}
