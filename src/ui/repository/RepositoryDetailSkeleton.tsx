export function RepositoryDetailSkeleton() {
  return (
    <div className="animate-pulse">
      {/* リポジトリ名とオーナー情報 */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 bg-gray-200 rounded-full shrink-0" />
        <div className="flex-1">
          <div className="h-8 bg-gray-200 rounded w-3/4 mb-2" />
          <div className="h-4 bg-gray-200 rounded w-1/4" />
        </div>
      </div>

      {/* 説明文 */}
      <div className="space-y-2 mb-8">
        <div className="h-4 bg-gray-200 rounded w-full" />
        <div className="h-4 bg-gray-200 rounded w-4/5" />
      </div>

      {/* 統計情報 */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Star数 */}
        <div className="p-4 border rounded-lg">
          <div className="h-4 bg-gray-200 rounded w-1/3 mb-2" />
          <div className="h-6 bg-gray-200 rounded w-2/3" />
        </div>

        {/* Watcher数 */}
        <div className="p-4 border rounded-lg">
          <div className="h-4 bg-gray-200 rounded w-1/3 mb-2" />
          <div className="h-6 bg-gray-200 rounded w-2/3" />
        </div>

        {/* Fork数 */}
        <div className="p-4 border rounded-lg">
          <div className="h-4 bg-gray-200 rounded w-1/3 mb-2" />
          <div className="h-6 bg-gray-200 rounded w-2/3" />
        </div>

        {/* Issue数 */}
        <div className="p-4 border rounded-lg">
          <div className="h-4 bg-gray-200 rounded w-1/3 mb-2" />
          <div className="h-6 bg-gray-200 rounded w-2/3" />
        </div>
      </div>

      {/* その他の情報 */}
      <div className="mt-8 space-y-4">
        {/* 言語 */}
        <div className="flex items-center gap-2">
          <div className="h-4 bg-gray-200 rounded w-16" />
          <div className="h-4 bg-gray-200 rounded w-24" />
        </div>

        {/* 最終更新日 */}
        <div className="flex items-center gap-2">
          <div className="h-4 bg-gray-200 rounded w-20" />
          <div className="h-4 bg-gray-200 rounded w-32" />
        </div>
      </div>
    </div>
  );
}
