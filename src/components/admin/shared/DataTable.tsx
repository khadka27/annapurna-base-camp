"use client";

import React, { useEffect, useState } from "react";
import {
  flexRender,
  type ColumnVisibilityState,
  type PaginationState,
  type RowData,
  type SortingState,
} from "@tanstack/react-table";
import {
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useLegacyTable,
  type LegacyColumnDef,
} from "@tanstack/react-table/legacy";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Check,
  ChevronLeft,
  ChevronRight,
  Columns3,
  Rows3,
} from "lucide-react";
import { EmptyState } from "./EmptyState";
import { LoadingSkeleton } from "./LoadingSkeleton";

interface DataTableProps<TData extends RowData> {
  data: TData[];
  columns: LegacyColumnDef<TData, unknown>[];
  loading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: React.ReactNode;
  toolbarLeft?: React.ReactNode;
  toolbarRight?: React.ReactNode;
  onRowClick?: (row: TData) => void;
  renderMobileCard?: (row: TData) => React.ReactNode;
  initialPageSize?: number;
  getRowId?: (row: TData) => string;
}

export function DataTable<TData extends RowData>({
  data,
  columns,
  loading = false,
  emptyTitle = "No records found",
  emptyDescription = "Try adjusting your search or filter criteria.",
  emptyAction,
  toolbarLeft,
  toolbarRight,
  onRowClick,
  renderMobileCard,
  initialPageSize = 10,
  getRowId,
}: DataTableProps<TData>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnVisibility, setColumnVisibility] =
    useState<ColumnVisibilityState>({});
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: initialPageSize,
  });
  const [dense, setDense] = useState(false);
  const [colMenuOpen, setColMenuOpen] = useState(false);

  // Reset to page 0 when data length changes sharply from filters
  useEffect(() => {
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  }, [data.length]);

  const table = useLegacyTable({
    data,
    columns,
    getRowId,
    state: {
      sorting,
      columnVisibility,
      pagination,
    },
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  if (loading) {
    return <LoadingSkeleton rows={5} />;
  }

  const rows = table.getRowModel().rows;
  const pageCount = Math.max(1, table.getPageCount());
  const currentPage = table.getState().pagination.pageIndex + 1;

  return (
    <div className="space-y-3">
      {/* Toolbar */}
      {(toolbarLeft || toolbarRight || columns.length > 3) && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0">
            {toolbarLeft}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {toolbarRight}

            {/* Density Toggle */}
            <button
              type="button"
              onClick={() => setDense((d) => !d)}
              title={dense ? "Comfortable row density" : "Compact row density"}
              aria-label="Toggle table density"
              className="hidden md:inline-flex items-center gap-1.5 h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-active-nav)] text-[13px] font-medium text-[var(--adm-text-sec)] transition-colors cursor-pointer"
            >
              <Rows3 className="w-3.5 h-3.5" />
              <span>{dense ? "Compact" : "Default"}</span>
            </button>

            {/* Column Visibility Popover */}
            <div className="relative hidden md:block">
              <button
                type="button"
                onClick={() => setColMenuOpen((v) => !v)}
                aria-expanded={colMenuOpen}
                className="inline-flex items-center gap-1.5 h-10 px-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-active-nav)] text-[13px] font-medium text-[var(--adm-text-sec)] transition-colors cursor-pointer"
              >
                <Columns3 className="w-3.5 h-3.5" />
                <span>Columns</span>
              </button>

              {colMenuOpen && (
                <div
                  onMouseLeave={() => setColMenuOpen(false)}
                  className="absolute right-0 mt-1.5 w-48 rounded-[10px] border border-[var(--adm-border)] bg-[var(--adm-card)] shadow-[0_12px_28px_rgba(0,0,0,0.12)] p-1.5 z-30"
                >
                  {table
                    .getAllLeafColumns()
                    .filter((col) => col.getCanHide())
                    .map((col) => {
                      const visible = col.getIsVisible();
                      const label =
                        typeof col.columnDef.header === "string"
                          ? col.columnDef.header
                          : col.id;
                      return (
                        <button
                          key={col.id}
                          type="button"
                          onClick={() => col.toggleVisibility(!visible)}
                          className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-[7px] text-[13px] text-[var(--adm-text)] hover:bg-[var(--adm-active-nav)] cursor-pointer text-left"
                        >
                          <span className="truncate capitalize">{label}</span>
                          {visible && (
                            <Check className="w-3.5 h-3.5 text-[var(--adm-accent)] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {data.length === 0 ? (
        <EmptyState
          title={emptyTitle}
          description={emptyDescription}
          action={emptyAction}
        />
      ) : (
        <>
          {/* Mobile Card List (when renderMobileCard is supplied) */}
          {renderMobileCard && (
            <div className="md:hidden space-y-3">
              {rows.map((row) => (
                <div key={row.id}>{renderMobileCard(row.original)}</div>
              ))}
            </div>
          )}

          {/* Desktop / Tablet Contained Scroll Table */}
          <div
            className={`${
              renderMobileCard ? "hidden md:block" : "block"
            } rounded-[12px] border border-[var(--adm-border)] bg-[var(--adm-card)] overflow-hidden`}
          >
            <div className="overflow-x-auto max-h-[680px]">
              <table className="w-full border-collapse text-left">
                <thead className="sticky top-0 z-10 bg-[var(--adm-subtle)] border-b border-[var(--adm-border)]">
                  {table.getHeaderGroups().map((headerGroup) => (
                    <tr key={headerGroup.id}>
                      {headerGroup.headers.map((header) => {
                        const canSort = header.column.getCanSort();
                        const sorted = header.column.getIsSorted();
                        return (
                          <th
                            key={header.id}
                            className={`px-4 ${
                              dense ? "py-2.5" : "py-3"
                            } text-[12px] font-semibold text-[var(--adm-muted)] tracking-[0.02em] whitespace-nowrap select-none`}
                          >
                            {header.isPlaceholder ? null : canSort ? (
                              <button
                                type="button"
                                onClick={header.column.getToggleSortingHandler()}
                                className="inline-flex items-center gap-1.5 hover:text-[var(--adm-text)] transition-colors cursor-pointer"
                              >
                                {flexRender(
                                  header.column.columnDef.header,
                                  header.getContext()
                                )}
                                {sorted === "asc" ? (
                                  <ArrowUp className="w-3.5 h-3.5 text-[var(--adm-text)]" />
                                ) : sorted === "desc" ? (
                                  <ArrowDown className="w-3.5 h-3.5 text-[var(--adm-text)]" />
                                ) : (
                                  <ArrowUpDown className="w-3 h-3 opacity-50" />
                                )}
                              </button>
                            ) : (
                              flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )
                            )}
                          </th>
                        );
                      })}
                    </tr>
                  ))}
                </thead>

                <tbody className="divide-y divide-[var(--adm-border)]">
                  {rows.map((row) => (
                    <tr
                      key={row.id}
                      onClick={() => onRowClick?.(row.original)}
                      className={`transition-colors ${
                        onRowClick
                          ? "cursor-pointer hover:bg-[var(--adm-active-nav)]/60"
                          : "hover:bg-[var(--adm-active-nav)]/35"
                      }`}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <td
                          key={cell.id}
                          className={`px-4 ${
                            dense ? "py-2.5" : "py-3.5"
                          } text-[14px] text-[var(--adm-text)] align-middle`}
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination Footer */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1 text-[13px] text-[var(--adm-muted)]">
            <div className="flex items-center gap-3">
              <span>
                Showing{" "}
                <strong className="font-medium text-[var(--adm-text)]">
                  {rows.length}
                </strong>{" "}
                of{" "}
                <strong className="font-medium text-[var(--adm-text)]">
                  {data.length}
                </strong>{" "}
                records
              </span>

              <div className="flex items-center gap-1.5">
                <label htmlFor="admin-page-size" className="sr-only">
                  Rows per page
                </label>
                <select
                  id="admin-page-size"
                  value={table.getState().pagination.pageSize}
                  onChange={(e) => table.setPageSize(Number(e.target.value))}
                  className="h-8 px-2 rounded-[7px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[12.5px] text-[var(--adm-text)] focus:outline-none focus:border-[var(--adm-accent)]"
                >
                  {[10, 20, 50, 100].map((size) => (
                    <option key={size} value={size}>
                      {size} / page
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[12.5px] tabular-nums">
                Page {currentPage} of {pageCount}
              </span>
              <button
                type="button"
                disabled={!table.getCanPreviousPage()}
                onClick={() => table.previousPage()}
                aria-label="Previous page"
                className="w-9 h-9 rounded-[8px] border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-active-nav)] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center text-[var(--adm-text)] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={!table.getCanNextPage()}
                onClick={() => table.nextPage()}
                aria-label="Next page"
                className="w-9 h-9 rounded-[8px] border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-active-nav)] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center text-[var(--adm-text)] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
