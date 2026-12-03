import { useMutation } from '@tanstack/react-query';
import { createSaveSearch } from '../actions/save-search-action';

export const useSaveSearchMutation = () => {
    return useMutation({
        mutationFn: (url: string | undefined) => createSaveSearch(url),
    });
};
