import { GitHubRepository } from "./github";

export type SearchFormProps = {
  onSubmit: (query: string) => Promise<void>;
  isLoading?: boolean;
};

export type PaginationInfo = {
  currentPage: number;
  perPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export type SearchResults = {
  repositories: GitHubRepository[] | null;
  totalCount: number;
  isLoading: boolean;
  pagination: PaginationInfo;
};
