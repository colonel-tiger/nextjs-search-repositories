import { SearchResults } from "@/lib/types/components";
import { Pagination } from "@/ui/pagination/Pagination";
import { RepositorySkeleton } from "./RepositorySkeleton";
import Image from "next/image";

export function RepositoryList({
  repositories,
  totalCount,
  isLoading,
  pagination,
}: SearchResults) {
  if (isLoading) {
    return (
      <div className="mt-8">
        <p className="text-sm text-gray-600 mb-4">検索中...</p>
        <RepositorySkeleton />
      </div>
    );
  }

  if (!repositories) {
    return null;
  }

  if (repositories.length === 0) {
    return (
      <div className="mt-8 text-center">
        <p>リポジトリが見つかりませんでした。</p>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <p className="text-sm text-gray-600 mb-4">
        {totalCount.toLocaleString()}件のリポジトリが見つかりました
      </p>
      <div className="space-y-4">
        {repositories.map((repo) => (
          <div
            key={repo.id}
            className="p-4 border rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex gap-6 items-center min-h-[96px]">
              <div className="shrink-0">
                <Image
                  src={repo.owner.avatar_url}
                  alt={repo.owner.login}
                  width={64}
                  height={64}
                  className="rounded-full"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-3">
                  <h2 className="text-lg font-semibold truncate">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      {repo.full_name}
                    </a>
                  </h2>
                  {repo.language && (
                    <p className="text-sm text-gray-500 shrink-0">
                      {repo.language}
                    </p>
                  )}
                </div>
                <div className="h-[3em] mt-1">
                  {repo.description && (
                    <p className="text-gray-600 line-clamp-2">
                      {repo.description}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Pagination {...pagination} />
    </div>
  );
}
