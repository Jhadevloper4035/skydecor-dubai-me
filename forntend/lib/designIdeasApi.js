import { cache } from "react";

const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  "http://localhost:8000/api/v1";

export const getDesignIdeas = cache(async () => {
  try {
    const ideas = [];
    let page = 1;
    let pages = 1;
    while (page <= pages) {
      const response = await fetch(`${apiBaseUrl}/design-ideas?limit=100&page=${page}`, { cache: "no-store" });
      if (!response.ok) throw new Error(`Design ideas request failed: ${response.status}`);
      const payload = await response.json();
      ideas.push(...payload.data.designIdeas);
      pages = payload.pagination.pages;
      page += 1;
    }
    return ideas;
  } catch (error) {
    console.error("Unable to load design ideas:", error.message);
    return [];
  }
});

export const getDesignIdea = cache(async (slug) => {
  try {
    const response = await fetch(`${apiBaseUrl}/design-ideas/slug/${encodeURIComponent(slug)}`, { cache: "no-store" });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`Design idea request failed: ${response.status}`);
    const payload = await response.json();
    return payload.data.designIdea || null;
  } catch (error) {
    console.error("Unable to load design idea:", error.message);
    throw error;
  }
});
