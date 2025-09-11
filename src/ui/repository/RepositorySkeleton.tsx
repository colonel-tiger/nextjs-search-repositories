export function RepositorySkeleton() {
  return (
    <div className="p-4 border rounded-lg animate-pulse">
      <div className="flex gap-6 items-center min-h-[96px]">
        <div className="shrink-0">
          {/* アバター画像のスケルトン */}
          <div className="w-16 h-16 bg-gray-200 rounded-full" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3">
            {/* リポジトリ名のスケルトン */}
            <div className="h-7 bg-gray-200 rounded w-2/3" />
            {/* 言語のスケルトン */}
            <div className="h-5 bg-gray-200 rounded w-20 shrink-0" />
          </div>
          {/* 説明文のスケルトン */}
          <div className="h-[3em] mt-1 space-y-2">
            <div className="h-5 bg-gray-200 rounded w-full" />
            <div className="h-5 bg-gray-200 rounded w-4/5" />
          </div>
        </div>
      </div>
    </div>
  );
}
