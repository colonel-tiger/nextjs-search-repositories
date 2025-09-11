import {
  SearchRepositoriesParams,
  SearchRepositoriesResponse,
  GetRepositoryResponse,
} from "../types/github";

const GITHUB_API_BASE_URL = "https://api.github.com";

// GitHub APIの検索結果の制限
export const MAX_RESULTS = 1000; // 検索結果の最大取得件数
export const PER_PAGE = 20; // 1ページあたりの件数
export const MAX_PAGES = Math.ceil(MAX_RESULTS / PER_PAGE); // 最大ページ数

export class GitHubApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public response: Response
  ) {
    super(message);
    this.name = "GitHubApiError";
  }
}

export class GitHubClient {
  private token: string;
  private baseUrl: string;

  constructor(token: string, baseUrl: string = GITHUB_API_BASE_URL) {
    this.token = token;
    this.baseUrl = baseUrl;
  }

  /**
   * リポジトリを検索
   * @see https://docs.github.com/ja/rest/search/search#search-repositories
   *
   * @param params 検索パラメータ
   * @param params.q 検索クエリ（必須）
   * @param params.sort 並び順の基準
   * @param params.order 並び順の方向
   * @param params.per_page 1ページあたりの件数
   * @param params.page ページ番号
   * @returns 検索結果
   * @throws {GitHubApiError} APIリクエストが失敗した場合
   */
  async searchRepositories(
    params: SearchRepositoriesParams
  ): Promise<SearchRepositoriesResponse> {
    const queryParams = new URLSearchParams();

    // Required parameter
    queryParams.append("q", params.q);

    // Optional parameters
    if (params.sort) queryParams.append("sort", params.sort);
    if (params.order) queryParams.append("order", params.order);
    queryParams.append("per_page", (params.per_page || PER_PAGE).toString());
    if (params.page) queryParams.append("page", params.page.toString());

    const response = await fetch(
      `${this.baseUrl}/search/repositories?${queryParams.toString()}`,
      {
        headers: {
          Accept: "application/vnd.github.v3+json",
          Authorization: `Bearer ${this.token}`,
          "X-GitHub-Api-Version": "2022-11-28",
        },
      }
    );

    if (!response.ok) {
      throw new GitHubApiError(
        `GitHub API error: ${response.statusText}`,
        response.status,
        response
      );
    }

    // Check rate limit
    const rateLimit = {
      limit: Number(response.headers.get("x-ratelimit-limit")),
      remaining: Number(response.headers.get("x-ratelimit-remaining")),
      reset: Number(response.headers.get("x-ratelimit-reset")),
    };

    // Warn if rate limit is low
    if (rateLimit.remaining < 10) {
      console.warn(
        `GitHub API rate limit is low: ${
          rateLimit.remaining
        } requests remaining, resets at ${new Date(
          rateLimit.reset * 1000
        ).toLocaleString()}`
      );
    }

    return response.json();
  }

  /**
   * リポジトリの詳細情報を取得
   * @see https://docs.github.com/ja/rest/repos/repos#get-a-repository
   *
   * @param owner リポジトリのオーナー名
   * @param repo リポジトリ名
   * @returns リポジトリの詳細情報
   * @throws {GitHubApiError} APIリクエストが失敗した場合
   */
  async getRepository(
    owner: string,
    repo: string
  ): Promise<GetRepositoryResponse> {
    const response = await fetch(`${this.baseUrl}/repos/${owner}/${repo}`, {
      headers: {
        Accept: "application/vnd.github.v3+json",
        Authorization: `Bearer ${this.token}`,
        "X-GitHub-Api-Version": "2022-11-28",
      },
    });

    if (!response.ok) {
      throw new GitHubApiError(
        `GitHub API error: ${response.statusText}`,
        response.status,
        response
      );
    }

    // Check rate limit
    const rateLimit = {
      limit: Number(response.headers.get("x-ratelimit-limit")),
      remaining: Number(response.headers.get("x-ratelimit-remaining")),
      reset: Number(response.headers.get("x-ratelimit-reset")),
    };

    // Warn if rate limit is low
    if (rateLimit.remaining < 10) {
      console.warn(
        `GitHub API rate limit is low: ${
          rateLimit.remaining
        } requests remaining, resets at ${new Date(
          rateLimit.reset * 1000
        ).toLocaleString()}`
      );
    }

    return response.json();
  }
}
