import { useMutation } from "@tanstack/react-query";
import { createSaveSearch } from "../actions/save-search-action";

export const useSaveSearchMutation = () => {
  return useMutation({
    mutationFn: ({ url, title }: { url: string | undefined; title: string }) =>
      createSaveSearch(url, title),
  });
};
