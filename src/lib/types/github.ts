// リポジトリの基本情報の型
// 検索結果とリポジトリ詳細の両方で使用される共通のフィールドを含む
export type GitHubRepository = {
  // Required fields
  id: number;
  node_id: string;
  name: string;
  full_name: string;
  private: boolean;
  owner: {
    login: string;
    id: number;
    node_id: string;
    avatar_url: string;
    url: string;
    html_url: string;
    type: string;
  };
  html_url: string;
  description: string | null;
  fork: boolean;
  url: string;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  homepage: string | null;
  size: number;
  stargazers_count: number;
  watchers_count: number;
  language: string | null;
  forks_count: number;
  open_issues_count: number;
  default_branch: string;
  score: number;

  // Optional fields that we might use
  topics?: string[];
  visibility?: string;
  archived?: boolean;
  disabled?: boolean;
  license?: {
    key: string;
    name: string;
    url: string;
  } | null;
};

// リポジトリ検索のレスポンス型
// GET /search/repositories のレスポンス
export type SearchRepositoriesResponse = {
  total_count: number;
  incomplete_results: boolean;
  items: GitHubRepository[];
};

// リポジトリ検索のパラメータ型
// GET /search/repositories のクエリパラメータ
export type SearchRepositoriesParams = {
  q: string;
  sort?: "stars" | "forks" | "help-wanted-issues" | "updated";
  order?: "desc" | "asc";
  per_page?: number;
  page?: number;
};

// リポジトリ詳細のレスポンス型
// GET /repos/{owner}/{repo} のレスポンス
export type GetRepositoryResponse = {
  // 基本情報
  id: number;
  node_id: string;
  name: string;
  full_name: string;
  private: boolean;
  owner: {
    login: string;
    id: number;
    node_id: string;
    avatar_url: string;
    gravatar_id: string;
    url: string;
    html_url: string;
    type: string;
    site_admin: boolean;
  };
  html_url: string;
  description: string | null;
  fork: boolean;
  url: string;
  homepage: string | null;

  // 統計情報
  language: string | null;
  forks_count: number;
  stargazers_count: number;
  watchers_count: number;
  subscribers_count: number;
  network_count: number;
  size: number;
  open_issues_count: number;

  // リポジトリの設定
  default_branch: string;
  topics: string[];
  has_issues: boolean;
  has_projects: boolean;
  has_wiki: boolean;
  has_pages: boolean;
  has_downloads: boolean;
  has_discussions: boolean;
  archived: boolean;
  disabled: boolean;
  visibility: string;

  // 日時情報
  pushed_at: string;
  created_at: string;
  updated_at: string;

  // アクセス権限（認証ユーザーの場合のみ）
  permissions?: {
    admin: boolean;
    maintain: boolean;
    push: boolean;
    triage: boolean;
    pull: boolean;
  };

  // ライセンス情報
  license: {
    key: string;
    name: string;
    spdx_id: string;
    url: string;
    node_id: string;
  } | null;

  // Organization情報（Organizationのリポジトリの場合のみ）
  organization?: {
    login: string;
    id: number;
    node_id: string;
    avatar_url: string;
    gravatar_id: string;
    url: string;
    html_url: string;
    type: string;
    site_admin: boolean;
  };
};
