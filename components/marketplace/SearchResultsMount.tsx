"use client";

import { Suspense } from "react";
import { SearchResults } from "@/components/marketplace/SearchResults";

export function SearchResultsMount() {
  return (
    <Suspense fallback={null}>
      <SearchResults />
    </Suspense>
  );
}
