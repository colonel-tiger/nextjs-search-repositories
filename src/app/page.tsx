"use client";

import { SearchForm } from "@/ui/search-form/SearchForm";
import { RepositoryList } from "@/ui/repository/RepositoryList";
import { GitHubClient } from "@/lib/github/client";
import { SearchResults } from "@/lib/types/components";
import { useState } from "react";

const client = new GitHubClient(process.env.NEXT_PUBLIC_GITHUB_ACCESS_TOKEN!);

export default function Home() {
  const [searchState, setSearchState] = useState<SearchResults>({
    repositories: null,
    totalCount: 0,
    isLoading: false,
  });

  const handleSearch = async (query: string) => {
    setSearchState((prev) => ({ ...prev, isLoading: true }));
    try {
      const response = await client.searchRepositories({
        q: query,
        sort: "stars",
        order: "desc",
      });
      setSearchState({
        repositories: response.items,
        totalCount: response.total_count,
        isLoading: false,
      });
    } catch (error) {
      setSearchState((prev) => ({ ...prev, isLoading: false }));
      throw error;
    }
  };

  return (
    <div>
      <SearchForm onSubmit={handleSearch} isLoading={searchState.isLoading} />
      <RepositoryList {...searchState} />
    </div>
  );
}
