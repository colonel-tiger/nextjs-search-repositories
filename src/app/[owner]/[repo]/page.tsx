"use client";

import { GitHubClient } from "@/lib/github/client";
import { GetRepositoryResponse } from "@/lib/types/github";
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
    return <div>Loading...</div>;
  }

  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  if (!repository) {
    return <div>リポジトリが見つかりませんでした。</div>;
  }

  return (
    <div>
      <h1>{repository.full_name}</h1>
      {/* TODO: 詳細情報の表示を実装 */}
    </div>
  );
}
