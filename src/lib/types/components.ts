import { GitHubRepository } from "./github";

export type SearchFormProps = {
  onSubmit: (query: string) => Promise<void>;
  isLoading?: boolean;
};

export type SearchResults = {
  repositories: GitHubRepository[] | null;
  totalCount: number;
  isLoading: boolean;
};
