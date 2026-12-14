"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface AdminPaginationProps {
  page: number;
  pageSize: number;
  total: number;
  itemLabel: string;
  onPageChange: (page: number) => void;
}

export function AdminPagination({
  page,
  pageSize,
  total,
  itemLabel,
  onPageChange,
}: AdminPaginationProps) {
  const totalPages = Math.ceil(total / pageSize);
  if (totalPages <= 1) return null;

  const startPage = Math.max(2, page - 1);
  const endPage = Math.min(totalPages - 1, page + 1);
  const pageItems: Array<number | "start-ellipsis" | "end-ellipsis"> = [1];

  if (startPage > 2) pageItems.push("start-ellipsis");
  for (let currentPage = startPage; currentPage <= endPage; currentPage += 1) {
    pageItems.push(currentPage);
  }
  if (endPage < totalPages - 1) pageItems.push("end-ellipsis");
  if (totalPages > 1) pageItems.push(totalPages);

  const firstItem = (page - 1) * pageSize + 1;
  const lastItem = Math.min(page * pageSize, total);

  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t px-4 py-3 sm:flex-row">
      <p className="text-sm text-muted-foreground">
        Showing {firstItem}–{lastItem} of {total} {itemLabel}
      </p>
      <nav aria-label={`${itemLabel} pages`} className="flex items-center gap-1">
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-label="Previous page"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        {pageItems.map((item) =>
          typeof item === "number" ? (
            <Button
              key={item}
              type="button"
              variant={item === page ? "default" : "outline"}
              size="sm"
              aria-current={item === page ? "page" : undefined}
              onClick={() => onPageChange(item)}
            >
              {item}
            </Button>
          ) : (
            <span key={item} className="px-1 text-muted-foreground" aria-hidden="true">
              …
            </span>
          )
        )}
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-label="Next page"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </nav>
    </div>
  );
}
