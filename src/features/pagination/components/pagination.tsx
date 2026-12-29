import { Button } from "@/components/ui/button";
import { usePagination, DOTS } from "../hooks/usePagination";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "cn";

interface PaginationProps {
  totalCount: number;
  pageSize: number;
  currentPage: number;
  siblingCount: number;
  onPervious: () => void;
  onNext: () => void;
  isPerviousDisable: boolean;
  isNextDisable: boolean;
  setPage: (page: number | string) => void;
  className?: string;
}

const Pagination = ({
  currentPage,
  pageSize,
  totalCount,
  siblingCount,
  onNext,
  onPervious,
  isPerviousDisable,
  isNextDisable,
  setPage,
  className,
}: PaginationProps) => {
  const pages = usePagination({
    totalCount,
    pageSize,
    currentPage,
    siblingCount,
  });

  return (
    <div
      className={cn(
        "flex items-center justify-center space-x-2 py-4",
        className,
      )}
    >
      <Button onClick={onPervious} disabled={isPerviousDisable} size="icon-lg">
        <ChevronLeft />
      </Button>

      {pages.map((page, i) =>
        page === DOTS ? (
          <span key={`dots-${i}`}>…</span>
        ) : (
          <Button
            size="icon-lg"
            key={page}
            disabled={page === currentPage}
            onClick={() => setPage(page)}
          >
            {page}
          </Button>
        ),
      )}

      <Button onClick={onNext} disabled={isNextDisable} size="icon-lg">
        <ChevronRight />
      </Button>
    </div>
  );
};

export default Pagination;
