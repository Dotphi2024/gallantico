"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, FileText, Search } from "lucide-react";
import type { DocumentLink } from "@/data/innerPages";

const PAGE_SIZE = 12;

export function DocumentGrid({ docs }: { docs: DocumentLink[] }) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  if (!docs || docs.length === 0) return null;

  const filtered = query.trim()
    ? docs.filter((d) => d.label.toLowerCase().includes(query.toLowerCase()))
    : docs;

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const paginated = filtered.slice(startIdx, startIdx + PAGE_SIZE);

  const handleQueryChange = (val: string) => {
    setQuery(val);
    setPage(1);
  };

  // Build compact page number list (with ellipsis for large page counts)
  const getPageNumbers = (): (number | "...")[] => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages: (number | "...")[] = [1];
    if (safePage > 3) pages.push("...");
    for (let i = Math.max(2, safePage - 1); i <= Math.min(totalPages - 1, safePage + 1); i++) {
      pages.push(i);
    }
    if (safePage < totalPages - 2) pages.push("...");
    pages.push(totalPages);
    return pages;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#9e7720] font-semibold">
            Documents &amp; Filings ({filtered.length})
          </p>
          {filtered.length > PAGE_SIZE && (
            <p className="mt-1 text-xs text-slate-500">
              Showing {startIdx + 1}&ndash;{Math.min(startIdx + PAGE_SIZE, filtered.length)} of{" "}
              {filtered.length}
            </p>
          )}
        </div>

        {docs.length > 6 && (
          <div className="relative w-full sm:w-72">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Filter documents..."
              className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#c59b38] focus:outline-none"
            />
          </div>
        )}
      </div>

      {paginated.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          No documents match &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {paginated.map((doc) => (
            <a
              key={doc.url}
              href={doc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs hover:border-[#c59b38] hover:shadow-md hover:-translate-y-0.5 transition-all"
            >
              <div className="absolute inset-y-0 left-0 w-1 bg-[#0b162c] group-hover:bg-[#d9b55b] transition-colors" />
              <div className="flex items-start gap-3 pl-2 min-w-0">
                <div className="h-9 w-9 shrink-0 rounded-lg bg-amber-50 border border-amber-200/70 text-[#9e7720] flex items-center justify-center group-hover:bg-[#0b162c] group-hover:text-[#d9b55b] transition-colors">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 group-hover:text-[#0b162c] line-clamp-2">
                    {doc.label}
                  </p>
                  <p className="mt-1 text-[11px] font-mono text-slate-400 uppercase">
                    PDF Document
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-[#9e7720] shrink-0 mt-1" />
            </a>
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200">
          <p className="text-xs font-mono text-slate-500">
            Page {safePage} of {totalPages}
          </p>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#c59b38] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Prev</span>
            </button>

            {getPageNumbers().map((num, idx) =>
              num === "..." ? (
                <span key={`ellipsis-${idx}`} className="px-2 text-xs text-slate-400">
                  ...
                </span>
              ) : (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  className={`h-8 min-w-8 rounded-lg px-2.5 text-xs font-mono font-semibold transition-colors cursor-pointer ${
                    num === safePage
                      ? "bg-[#0b162c] text-[#d9b55b] border border-[#0b162c]"
                      : "bg-white text-slate-700 border border-slate-200 hover:border-[#c59b38]"
                  }`}
                >
                  {num}
                </button>
              )
            )}

            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#c59b38] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
