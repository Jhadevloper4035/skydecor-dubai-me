import { useEffect, useState } from "react";

export function useLibrary(collection) {
  const [state, setState] = useState({ items: [], status: "loading" });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        let page = 1;
        let pages = 1;
        const items = [];
        while (page <= pages) {
          const response = await fetch(`/api/v1/${collection}?limit=100&page=${page}`, {
            signal: controller.signal,
            cache: "no-store",
          });
          if (!response.ok) throw new Error("Unable to load library");
          const payload = await response.json();
          items.push(...payload.data[collection]);
          pages = payload.pagination.pages;
          page += 1;
        }
        setState({ items, status: "succeeded" });
      } catch (error) {
        if (error.name !== "AbortError") setState({ items: [], status: "failed" });
      }
    }

    load();
    return () => controller.abort();
  }, [collection]);

  return state;
}
