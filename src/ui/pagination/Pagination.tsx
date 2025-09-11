import { MAX_RESULTS, PER_PAGE, MAX_PAGES } from "@/lib/github/client";

type PaginationProps = {
  currentPage: number;
  totalCount: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
};

export function Pagination({
  currentPage,
  totalCount,
  onPageChange,
  siblingCount = 3,
}: PaginationProps) {
  // 総ページ数を計算（GitHub APIの制限を考慮）
  const limitedTotalCount = Math.min(totalCount, MAX_RESULTS);
  const totalPages = Math.min(
    Math.ceil(limitedTotalCount / PER_PAGE),
    MAX_PAGES
  );

  // 表示するページ番号の範囲を計算
  let startPage: number;
  let endPage: number;

  if (currentPage <= siblingCount) {
    // 前方にある場合は、1から6ページ目まで表示
    startPage = 1;
    endPage = Math.min(totalPages, 6);
  } else if (currentPage > totalPages - siblingCount) {
    // 後方にある場合は、最後から6ページ前から表示
    startPage = Math.max(1, totalPages - 5);
    endPage = totalPages;
  } else {
    // それ以外は前後3ページずつ表示
    startPage = currentPage - siblingCount;
    endPage = currentPage + siblingCount;
  }

  // ページ番号の配列を生成
  const pages = Array.from(
    { length: endPage - startPage + 1 },
    (_, i) => startPage + i
  );

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      {/* 最初のページへ */}
      <button
        onClick={() => onPageChange(1)}
        disabled={currentPage === 1}
        aria-label="最初のページへ"
        className="px-3 py-2 text-sm border rounded hover:bg-blue-50 disabled:opacity-50 disabled:hover:bg-transparent disabled:cursor-not-allowed"
      >
        &lt;&lt;
      </button>

      {/* 前のページへ */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="前のページへ"
        className="px-3 py-2 text-sm border rounded hover:bg-blue-50 disabled:opacity-50 disabled:hover:bg-transparent disabled:cursor-not-allowed"
      >
        &lt;
      </button>

      {/* ページ番号 */}
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          disabled={page === currentPage}
          aria-label={`${page}ページへ`}
          aria-current={page === currentPage ? "page" : undefined}
          className={`px-3 py-2 text-sm border rounded
            ${
              page === currentPage
                ? "bg-blue-600 text-white border-blue-600 hover:bg-blue-700"
                : "hover:bg-blue-50"
            }
            disabled:cursor-not-allowed`}
        >
          {page}
        </button>
      ))}

      {/* 次のページへ */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="次のページへ"
        className="px-3 py-2 text-sm border rounded hover:bg-blue-50 disabled:opacity-50 disabled:hover:bg-transparent disabled:cursor-not-allowed"
      >
        &gt;
      </button>

      {/* 最後のページへ */}
      <button
        onClick={() => onPageChange(totalPages)}
        disabled={currentPage === totalPages}
        aria-label="最後のページへ"
        className="px-3 py-2 text-sm border rounded hover:bg-blue-50 disabled:opacity-50 disabled:hover:bg-transparent disabled:cursor-not-allowed"
      >
        &gt;&gt;
      </button>
    </div>
  );
}
