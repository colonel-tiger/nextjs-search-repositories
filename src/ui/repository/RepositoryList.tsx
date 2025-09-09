import { SearchResults } from "@/lib/types/components";

export function RepositoryList({
  repositories,
  totalCount,
  isLoading,
}: SearchResults) {
  if (isLoading) {
    return (
      <div className="mt-8 text-center">
        <p>検索中...</p>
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
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold truncate flex-1">
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  {repo.full_name}
                </a>
              </h2>
              <div className="flex items-center gap-1 text-sm text-gray-600 shrink-0">
                <span>⭐️</span>
                <span>{repo.stargazers_count.toLocaleString()}</span>
              </div>
            </div>
            <div className="mt-2 space-y-2">
              {repo.description && (
                <p className="text-gray-600 line-clamp-2">{repo.description}</p>
              )}
              {repo.language && (
                <p className="text-sm text-gray-500">{repo.language}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
