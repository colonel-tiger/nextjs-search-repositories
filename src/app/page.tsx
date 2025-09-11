"use client";

import { GitHubClient, PER_PAGE } from "@/lib/github/client";
import { SearchResults } from "@/lib/types/components";
import { SearchForm } from "@/ui/search-form/SearchForm";
import { RepositoryList } from "@/ui/repository/RepositoryList";
import { useState } from "react";

if (!process.env.NEXT_PUBLIC_GITHUB_ACCESS_TOKEN) {
  throw new Error(
    "GitHub Access Tokenが設定されていません。.env.localファイルにNEXT_PUBLIC_GITHUB_ACCESS_TOKENを設定してください。"
  );
}

const client = new GitHubClient(process.env.NEXT_PUBLIC_GITHUB_ACCESS_TOKEN);

export default function Home() {
  const [searchState, setSearchState] = useState<SearchResults>({
    repositories: null,
    totalCount: 0,
    isLoading: false,
    pagination: {
      currentPage: 1,
      onPageChange: () => {},
    },
  });

  const handleSearch = async (query: string, page = 1) => {
    if (!query.trim()) return;

    setSearchState((prev) => ({ ...prev, isLoading: true }));

    try {
      const response = await client.searchRepositories({
        q: query,
        sort: "stars",
        order: "desc",
        page,
      });

      setSearchState({
        repositories: response.items,
        totalCount: response.total_count,
        isLoading: false,
        pagination: {
          currentPage: page,
          onPageChange: (newPage) => handleSearch(query, newPage),
        },
      });
    } catch (error) {
      setSearchState((prev) => ({ ...prev, isLoading: false }));
      throw error;
    }
  };

  return (
    <div>
      <SearchForm
        onSubmit={(query) => handleSearch(query)}
        isLoading={searchState.isLoading}
      />
      <RepositoryList {...searchState} />
    </div>
  );
}
