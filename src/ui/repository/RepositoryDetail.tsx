"use client";

import { GetRepositoryResponse } from "@/lib/types/github";
import Image from "next/image";
import Link from "next/link";

type Props = {
  repository: GetRepositoryResponse;
};

export function RepositoryDetail({ repository }: Props) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* リポジトリ名とオーナー情報 */}
      <div className="flex items-start gap-4 mb-8">
        <Link
          href={repository.owner.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0"
        >
          <Image
            src={repository.owner.avatar_url}
            alt={repository.owner.login}
            width={64}
            height={64}
            className="rounded-full"
          />
        </Link>
        <div>
          <h1 className="text-2xl font-bold mb-4">
            <Link
              href={repository.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              {repository.full_name}
            </Link>
          </h1>
          <dl className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <dt className="text-sm text-gray-500">言語:</dt>
              <dd>{repository.language || "未設定"}</dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="text-sm text-gray-500">ユーザー名:</dt>
              <dd>
                <Link
                  href={repository.owner.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  {repository.owner.login}
                </Link>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* 説明文 */}
      {repository.description && (
        <div className="h-[3em] mb-8">
          <p className="text-gray-700 line-clamp-2">{repository.description}</p>
        </div>
      )}

      {/* 統計情報 */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Star数 */}
        <div className="p-4 border rounded-lg">
          <p className="text-sm text-gray-500 mb-1">Stars</p>
          <p className="text-xl font-semibold">
            {repository.stargazers_count.toLocaleString()}
          </p>
        </div>

        {/* Watcher数 */}
        <div className="p-4 border rounded-lg">
          <p className="text-sm text-gray-500 mb-1">Watchers</p>
          <p className="text-xl font-semibold">
            {repository.subscribers_count.toLocaleString()}
          </p>
        </div>

        {/* Fork数 */}
        <div className="p-4 border rounded-lg">
          <p className="text-sm text-gray-500 mb-1">Forks</p>
          <p className="text-xl font-semibold">
            {repository.forks_count.toLocaleString()}
          </p>
        </div>

        {/* Issue数 */}
        <div className="p-4 border rounded-lg">
          <p className="text-sm text-gray-500 mb-1">Issues</p>
          <p className="text-xl font-semibold">
            {repository.open_issues_count.toLocaleString()}
          </p>
        </div>
      </div>

      {/* その他の情報 */}
      <div className="mt-8">
        <div className="flex items-center gap-2">
          <dt className="text-sm text-gray-500">最終更新:</dt>
          <dd>
            <time dateTime={repository.updated_at}>
              {new Date(repository.updated_at).toLocaleDateString()}
            </time>
          </dd>
        </div>
      </div>
    </div>
  );
}
