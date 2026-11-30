'use client';

import Pagination from '@/features/pagination/components/pagination';
import { useFilter } from '@/features/search/hooks/use-filter';

const PAGE_SIZE = 18;

interface ListingPaginationProps {
    totalCount: number;
}

const ListingPagination = ({ totalCount }: ListingPaginationProps) => {
    const { filter, setFilter } = useFilter();

    const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
    const currentPage = Math.min(Math.max(filter.page, 1), totalPages);

    const goTo = (page: number) => {
        setFilter({ page: Math.min(Math.max(page, 1), totalPages) });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <Pagination
            currentPage={currentPage}
            pageSize={PAGE_SIZE}
            totalCount={totalCount}
            siblingCount={1}
            isPerviousDisable={currentPage <= 1}
            isNextDisable={currentPage >= totalPages}
            onPervious={() => goTo(currentPage - 1)}
            onNext={() => goTo(currentPage + 1)}
            setPage={(page) => goTo(Number(page))}
        />
    );
};

export default ListingPagination;
