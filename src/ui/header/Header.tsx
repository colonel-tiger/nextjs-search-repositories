"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const pathname = usePathname();
  const isDetailPage = pathname !== "/";

  return (
    <header className="py-6 border-b">
      <div className="relative">
        {isDetailPage && (
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-800 absolute left-4 top-1/2 -translate-y-1/2"
          >
            戻る
          </Link>
        )}
        <div className="max-w-4xl mx-auto px-4">
          <Link href="/" className="text-2xl font-bold hover:opacity-80">
            GitHub Repository Search
          </Link>
        </div>
      </div>
    </header>
  );
}
