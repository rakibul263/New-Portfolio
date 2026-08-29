"use client";

import React, { useState, useMemo } from "react";
import {
  Search,
  ChevronDown,
  ChevronUp,
  ArrowUpDown,
  Plus,
  X,
  Download,
  FileSpreadsheet,
} from "lucide-react";
import { Button } from "./FormControls";

export interface Column<T> {
  key: string;
  header: string;
  render?: (item: T, index: number) => React.ReactNode;
  sortable?: boolean;
  className?: string;
}

interface FilterTab {
  id: string;
  label: string;
  count?: number;
}

interface AdminTableProps<T> {
  columns: Column<T>[];
  data: T[];
  searchKeys?: (keyof T)[];
  searchPlaceholder?: string;
  filterTabs?: FilterTab[];
  activeFilterTab?: string;
  onFilterTabChange?: (tabId: string) => void;
  onAddNew?: () => void;
  addNewLabel?: string;
  actions?: (item: T) => React.ReactNode;
  keyExtractor: (item: T) => string;
  emptyMessage?: string;
  pageSize?: number;
  exportFilename?: string;
}

export function AdminTable<T>({
  columns,
  data,
  searchKeys = [],
  searchPlaceholder = "Search records...",
  filterTabs,
  activeFilterTab,
  onFilterTabChange,
  onAddNew,
  addNewLabel = "ADD NEW",
  actions,
  keyExtractor,
  emptyMessage = "No records found.",
  pageSize = 10,
  exportFilename = "portfolio-data",
}: AdminTableProps<T>) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);

  // Search filtering
  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) return data;
    const query = searchQuery.toLowerCase();

    return data.filter((item: any) => {
      if (searchKeys.length > 0) {
        return searchKeys.some((key) => {
          const val = item[key];
          if (typeof val === "string") return val.toLowerCase().includes(query);
          if (typeof val === "number") return val.toString().includes(query);
          if (Array.isArray(val)) return val.some((v) => String(v).toLowerCase().includes(query));
          return false;
        });
      }
      return JSON.stringify(item).toLowerCase().includes(query);
    });
  }, [data, searchQuery, searchKeys]);

  // Sorting
  const sortedData = useMemo(() => {
    if (!sortKey) return filteredData;

    return [...filteredData].sort((a: any, b: any) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];

      if (aVal === bVal) return 0;
      if (aVal === undefined || aVal === null) return 1;
      if (bVal === undefined || bVal === null) return -1;

      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortDirection === "asc" ? aVal - bVal : bVal - aVal;
      }

      const strA = String(aVal).toLowerCase();
      const strB = String(bVal).toLowerCase();
      return sortDirection === "asc" ? strA.localeCompare(strB) : strB.localeCompare(strA);
    });
  }, [filteredData, sortKey, sortDirection]);

  // Pagination
  const totalPages = Math.ceil(sortedData.length / pageSize) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, currentPage, pageSize]);

  const handleSort = (key: string) => {
    if (sortKey === key) {
      if (sortDirection === "asc") {
        setSortDirection("desc");
      } else {
        setSortKey(null);
      }
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  };

  const exportCSV = () => {
    if (sortedData.length === 0) return;
    const headers = columns.map((c) => c.header).join(",");
    const rows = sortedData.map((item: any) =>
      columns
        .map((c) => {
          const val = item[c.key];
          const text = typeof val === "object" ? JSON.stringify(val) : String(val ?? "");
          return `"${text.replace(/"/g, '""')}"`;
        })
        .join(",")
    );
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${exportFilename}-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full space-y-3">
      {/* Top Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#121212]/15 dark:border-[#383530]">
        <div className="flex items-center gap-2 flex-1 max-w-md">
          <div className="relative w-full">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B655D] dark:text-[#9A9188]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder={searchPlaceholder}
              className="w-full pl-9 pr-8 py-1.5 bg-[#FAF8F5] dark:bg-[#141416] border border-[#121212]/30 dark:border-[#383530] text-[12px] font-sans text-[#121212] dark:text-[#FAF8F5] placeholder-[#6B655D] dark:placeholder-[#9A9188] focus:outline-none focus:border-[#121212] dark:focus:border-[#D4AF37] rounded-xs transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B655D] hover:text-[#121212] dark:hover:text-[#FAF8F5] cursor-pointer"
              >
                <X size={13} />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {sortedData.length > 0 && (
            <Button
              variant="secondary"
              size="sm"
              onClick={exportCSV}
              icon={<Download size={12} />}
              title="Export filtered records to CSV"
            >
              EXPORT
            </Button>
          )}

          {onAddNew && (
            <Button variant="primary" size="sm" onClick={onAddNew} icon={<Plus size={13} />}>
              {addNewLabel}
            </Button>
          )}
        </div>
      </div>

      {/* Filter Tabs if available */}
      {filterTabs && filterTabs.length > 0 && (
        <div className="flex items-center flex-wrap gap-1.5 pb-2">
          {filterTabs.map((tab) => {
            const isActive = activeFilterTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  onFilterTabChange?.(tab.id);
                  setCurrentPage(1);
                }}
                className={`px-3 py-1 font-mono text-[10.5px] font-bold tracking-wider uppercase rounded-xs transition-colors cursor-pointer border ${
                  isActive
                    ? "bg-[#121212] dark:bg-[#FAF8F5] text-[#FAF8F5] dark:text-[#121212] border-[#121212] dark:border-[#FAF8F5]"
                    : "bg-[#FAF8F5] dark:bg-[#141416] text-[#6B655D] dark:text-[#C5BEB4] border-[#121212]/20 dark:border-[#383530] hover:border-[#121212]/50 hover:text-[#121212] dark:hover:text-[#FAF8F5]"
                }`}
              >
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span className="ml-1.5 opacity-75 font-normal">({tab.count})</span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Main Table View */}
      <div className="overflow-x-auto border border-[#121212] dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#18181A] rounded-xs shadow-xs transition-colors duration-300">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#121212] dark:border-[#383530] bg-[#EAE4D9]/80 dark:bg-[#202024] font-mono text-[10.5px] font-bold tracking-wider text-[#121212] dark:text-[#FAF8F5] uppercase transition-colors">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`py-2.5 px-3.5 ${col.className || ""} ${
                    col.sortable ? "cursor-pointer hover:bg-[#EAE4D9] dark:hover:bg-[#252528]" : ""
                  }`}
                  onClick={() => col.sortable && handleSort(col.key)}
                >
                  <div className="flex items-center gap-1.5">
                    <span>{col.header}</span>
                    {col.sortable && (
                      <span className="text-[#6B655D] dark:text-[#9A9188]">
                        {sortKey === col.key ? (
                          sortDirection === "asc" ? (
                            <ChevronUp size={12} />
                          ) : (
                            <ChevronDown size={12} />
                          )
                        ) : (
                          <ArrowUpDown size={11} className="opacity-40" />
                        )}
                      </span>
                    )}
                  </div>
                </th>
              ))}
              {actions && (
                <th className="py-2.5 px-3.5 text-right font-mono text-[10.5px] font-bold tracking-wider text-[#121212] dark:text-[#FAF8F5] uppercase w-28">
                  ACTIONS
                </th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#121212]/10 dark:divide-[#383530] font-sans text-[12.5px] text-[#2D2A26] dark:text-[#FAF8F5]">
            {paginatedData.length > 0 ? (
              paginatedData.map((item, idx) => (
                <tr
                  key={keyExtractor(item)}
                  className="hover:bg-[#F5F0EE] dark:hover:bg-[#202024] transition-colors duration-150"
                >
                  {columns.map((col) => (
                    <td key={col.key} className={`py-3 px-3.5 align-middle ${col.className || ""}`}>
                      {col.render ? col.render(item, idx) : (item as any)[col.key]}
                    </td>
                  ))}
                  {actions && (
                    <td className="py-3 px-3.5 text-right align-middle shrink-0">
                      <div className="flex items-center justify-end gap-1.5">{actions(item)}</div>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length + (actions ? 1 : 0)}
                  className="py-12 text-center text-sm text-[#6B655D] dark:text-[#9A9188] font-mono"
                >
                  <div className="flex flex-col items-center justify-center space-y-2">
                    <span className="text-xs uppercase tracking-wider">{emptyMessage}</span>
                    {onAddNew && (
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={onAddNew}
                        icon={<Plus size={12} />}
                      >
                        {addNewLabel}
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 text-[11px] font-mono text-[#6B655D] dark:text-[#9A9188]">
        <span>
          SHOWING <strong className="text-[#121212] dark:text-[#FAF8F5]">{paginatedData.length}</strong> OF <strong className="text-[#121212] dark:text-[#FAF8F5]">{sortedData.length}</strong> RECORDS
        </span>

        {totalPages > 1 && (
          <div className="flex items-center gap-1.5 self-end sm:self-auto">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="px-2.5 py-1 border border-[#121212]/30 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#141416] text-[#121212] dark:text-[#FAF8F5] hover:bg-[#121212] dark:hover:bg-[#FAF8F5] hover:text-[#FAF8F5] dark:hover:text-[#121212] transition-colors rounded-xs disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer uppercase text-[10px] font-bold"
            >
              PREV
            </button>
            <span className="px-2 font-bold text-[#121212] dark:text-[#FAF8F5]">
              {currentPage} / {totalPages}
            </span>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="px-2.5 py-1 border border-[#121212]/30 dark:border-[#383530] bg-[#FAF8F5] dark:bg-[#141416] text-[#121212] dark:text-[#FAF8F5] hover:bg-[#121212] dark:hover:bg-[#FAF8F5] hover:text-[#FAF8F5] dark:hover:text-[#121212] transition-colors rounded-xs disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer uppercase text-[10px] font-bold"
            >
              NEXT
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
