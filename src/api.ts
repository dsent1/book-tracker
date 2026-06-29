import type { SearchResult } from "./types";

// Shape of the fields we read from an Open Library search result document.
interface OpenLibraryDoc {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
}

interface OpenLibraryResponse {
  docs: OpenLibraryDoc[];
}

// Search the Open Library API and map the raw docs into our SearchResult shape.
// Throws on network failure or a non-OK HTTP response so the caller can show an error.
export async function searchBooks(query: string): Promise<SearchResult[]> {
  const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(
    query
  )}&limit=10`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Search request failed (HTTP ${res.status})`);
  }

  const data: OpenLibraryResponse = await res.json();
  return data.docs.map((doc) => ({
    id: doc.key,
    title: doc.title,
    author: doc.author_name?.[0] ?? "Unknown author",
    year: doc.first_publish_year,
    coverId: doc.cover_i,
  }));
}

// Build the cover thumbnail URL from an Open Library cover id.
export function coverUrl(coverId: number): string {
  return `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`;
}
