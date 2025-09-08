"use client";

import { SearchForm } from "@/ui/search-form/SearchForm";
import { useState } from "react";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    try {
      // TODO: 検索処理の実装
      console.log("Search query:", query);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <SearchForm onSubmit={handleSearch} isLoading={isLoading} />
    </div>
  );
}
