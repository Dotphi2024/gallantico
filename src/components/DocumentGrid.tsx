"use client";

import { useState } from "react";
import { ExternalLink, FileText, Search } from "lucide-react";
import type { DocumentLink } from "@/data/innerPages";

export function DocumentGrid({ docs }: { docs: DocumentLink[] }) {
  const [query, setQuery] = useState("");

  if (!docs || docs.length === 0) return null;

  const filtered = query.trim()
    ? docs.filter((d) => d.label.toLowerCase().includes(query.toLowerCase()))
    : docs;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#9e7720] font-semibold">
            Documents &amp; Filings ({filtered.length})
          </p>
        </div>

        {docs.length > 6 && (
          <div className="relative w-full sm:w-72">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter documents..."
              className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#c59b38] focus:outline-none"
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((doc) => (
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
                <p className="mt-1 text-[11px] font-mono text-slate-400 uppercase">PDF Document</p>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-[#9e7720] shrink-0 mt-1" />
          </a>
        ))}
      </div>
    </div>
  );
}
