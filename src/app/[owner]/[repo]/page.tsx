"use client";

import { GitHubClient } from "@/lib/github/client";
import { GetRepositoryResponse } from "@/lib/types/github";
import { RepositoryDetailSkeleton } from "@/ui/repository/RepositoryDetailSkeleton";
import { useEffect, useState } from "react";

type Props = {
  params: {
    owner: string;
    repo: string;
  };
};

export default function RepositoryDetail({ params }: Props) {
  const [repository, setRepository] = useState<GetRepositoryResponse | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRepository = async () => {
      if (!process.env.NEXT_PUBLIC_GITHUB_ACCESS_TOKEN) {
        setError(
          "GitHub Access Tokenが設定されていません。.env.localファイルにNEXT_PUBLIC_GITHUB_ACCESS_TOKENを設定してください。"
        );
        setIsLoading(false);
        return;
      }

      try {
        const client = new GitHubClient(
          process.env.NEXT_PUBLIC_GITHUB_ACCESS_TOKEN
        );
        const response = await client.getRepository(params.owner, params.repo);
        setRepository(response);
      } catch (err) {
        setError("リポジトリの取得に失敗しました。");
      } finally {
        setIsLoading(false);
      }
    };

    fetchRepository();
  }, [params.owner, params.repo]);

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <RepositoryDetailSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-red-500">{error}</div>
      </div>
    );
  }

  if (!repository) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div>リポジトリが見つかりませんでした。</div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1>{repository.full_name}</h1>
      {/* TODO: 詳細情報の表示を実装 */}
    </div>
  );
}
