import { CheckCircle2 } from "lucide-react";
import { DocumentGrid } from "@/components/DocumentGrid";
import type { ContentBlock, InnerPageData } from "@/data/innerPages";

const SIDEBAR_NOISE = new Set([
  "public issue",
  "take over or open offers",
  "code and policies",
  "corporate governance",
  "investor relations",
  "annual reports",
  "shareholding pattern",
  "prospectus",
  "board meeting intimation",
  "board meeting outcome",
  "investor grievance",
  "track record",
  "right issue",
  "preferential issue",
  "secretarial reports",
  "annual return",
]);

function normalize(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function InnerPageContent({
  page,
  fallbackDescription,
}: {
  page?: InnerPageData;
  fallbackDescription?: string;
}) {
  const docs = page?.docs ?? [];
  const docLabels = new Set(docs.map((d) => normalize(d.label)));
  const pageTitleNorm = page?.title ? normalize(page.title) : "";

  // Filter out sidebar menu noise, duplicate page titles, and blocks that duplicate PDF labels
  const cleanedBlocks: ContentBlock[] = (page?.blocks ?? []).filter((b) => {
    const norm = normalize(b.text);
    if (!norm) return false;
    if (SIDEBAR_NOISE.has(norm)) return false;
    if (norm === pageTitleNorm) return false;
    if (docs.length > 0 && docLabels.has(norm)) return false;
    // If page has PDFs, also strip h3/h2 lines that are just document titles without body copy
    if (docs.length > 0 && (b.tag === "h2" || b.tag === "h3")) {
      const matchesAnyDoc = docs.some((d) => {
        const dn = normalize(d.label);
        return dn.includes(norm) || norm.includes(dn);
      });
      if (matchesAnyDoc) return false;
    }
    return true;
  });

  // Group blocks into sections starting at h1/h2 if there are multiple headings with body/list items
  const hasNarrativeText = cleanedBlocks.some((b) => b.tag === "p" || b.tag === "li");

  // If this page is primarily a document repository (has docs and no narrative paragraphs/lists),
  // render ONLY the clean searchable DocumentGrid without dumping orphan heading lines.
  const showBlocks = cleanedBlocks.length > 0 && (docs.length === 0 || hasNarrativeText);

  // Group into sections when h2 headings exist alongside p/li items
  const sections: { heading?: string; items: ContentBlock[] }[] = [];
  if (showBlocks) {
    let current: { heading?: string; items: ContentBlock[] } = { items: [] };
    for (const block of cleanedBlocks) {
      if (block.tag === "h1" || block.tag === "h2") {
        if (current.heading || current.items.length > 0) {
          sections.push(current);
        }
        current = { heading: block.text, items: [] };
      } else {
        current.items.push(block);
      }
    }
    if (current.heading || current.items.length > 0) {
      sections.push(current);
    }
  }

  return (
    <section className="py-12 sm:py-16 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {showBlocks ? (
          <div className="space-y-6">
            {sections.map((sec, sIdx) => (
              <div
                key={sIdx}
                className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 sm:p-9 shadow-xs"
              >
                <div className="absolute inset-y-0 left-0 w-1 bg-[#0b162c]" />
                <div className="pl-2 space-y-4">
                  {sec.heading && (
                    <div className="flex items-center gap-3 pb-2 border-b border-slate-100">
                      <span className="h-1 w-6 rounded-full bg-[#c59b38]" />
                      <h2 className="font-serif text-xl sm:text-2xl font-semibold text-slate-950">
                        {sec.heading}
                      </h2>
                    </div>
                  )}

                  {sec.items.map((block, idx) => {
                    if (block.tag === "h3" || block.tag === "h4" || block.tag === "h5") {
                      return (
                        <h3
                          key={idx}
                          className="text-base sm:text-lg font-semibold text-[#0b162c] pt-1"
                        >
                          {block.text}
                        </h3>
                      );
                    }
                    if (block.tag === "li") {
                      return (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[#9e7720] shrink-0 mt-1" />
                          <span>{block.text}</span>
                        </div>
                      );
                    }
                    return (
                      <p
                        key={idx}
                        className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-4xl"
                      >
                        {block.text}
                      </p>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          docs.length === 0 &&
          fallbackDescription && (
            <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-10 shadow-xs">
              <p className="text-base text-slate-600 leading-relaxed max-w-3xl">
                {fallbackDescription}
              </p>
            </div>
          )
        )}

        {docs.length > 0 && <DocumentGrid docs={docs} />}
      </div>
    </section>
  );
}
