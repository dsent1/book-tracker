import type { SearchResult } from "./types";

// The subset of fields we read from an Open Library search result document.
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

// Throws on network failure or non-OK response so the caller can show an error.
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

export function coverUrl(coverId: number): string {
  return `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`;
}
