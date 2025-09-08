export type SearchFormProps = {
  onSubmit: (query: string) => Promise<void>;
  isLoading?: boolean;
};
