"use client";

import { SearchForm } from "@/ui/search-form/SearchForm";
import { RepositoryList } from "@/ui/repository/RepositoryList";
import { GitHubClient } from "@/lib/github/client";
import { SearchResults } from "@/lib/types/components";
import { useState } from "react";

const client = new GitHubClient(process.env.NEXT_PUBLIC_GITHUB_ACCESS_TOKEN!);

// GitHub APIの制限
const MAX_RESULTS = 1000; // 検索結果の最大取得件数
const PER_PAGE = 30; // 1ページあたりの件数（デフォルト値）
const MAX_PAGES = Math.ceil(MAX_RESULTS / PER_PAGE); // 最大ページ数

export default function Home() {
  const [searchState, setSearchState] = useState<SearchResults>({
    repositories: null,
    totalCount: 0,
    isLoading: false,
    pagination: {
      currentPage: 1,
      perPage: PER_PAGE,
      totalPages: 0,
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

      // 検索結果の総数を1000件に制限
      const limitedTotalCount = Math.min(response.total_count, MAX_RESULTS);
      const totalPages = Math.min(
        Math.ceil(limitedTotalCount / PER_PAGE),
        MAX_PAGES
      );

      setSearchState({
        repositories: response.items,
        totalCount: response.total_count, // 実際の総件数は表示用に保持
        isLoading: false,
        pagination: {
          currentPage: page,
          perPage: PER_PAGE,
          totalPages,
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
