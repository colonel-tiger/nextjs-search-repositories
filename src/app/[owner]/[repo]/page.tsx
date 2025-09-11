import { GitHubClient } from "@/lib/github/client";
import { RepositoryDetail } from "@/ui/repository/RepositoryDetail";
import { RepositoryDetailSkeleton } from "@/ui/repository/RepositoryDetailSkeleton";
import { Suspense } from "react";

type Props = {
  params: {
    owner: string;
    repo: string;
  };
};

async function getRepository(owner: string, repo: string) {
  if (!process.env.NEXT_PUBLIC_GITHUB_ACCESS_TOKEN) {
    throw new Error(
      "GitHub Access Tokenが設定されていません。.env.localファイルにNEXT_PUBLIC_GITHUB_ACCESS_TOKENを設定してください。"
    );
  }

  const client = new GitHubClient(process.env.NEXT_PUBLIC_GITHUB_ACCESS_TOKEN);
  return client.getRepository(owner, repo);
}

export default async function Page({ params }: Props) {
  const repository = await getRepository(params.owner, params.repo);

  return (
    <Suspense fallback={<RepositoryDetailSkeleton />}>
      <RepositoryDetail repository={repository} />
    </Suspense>
  );
}
