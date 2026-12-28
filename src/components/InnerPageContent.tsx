import { CheckCircle2 } from "lucide-react";
import { DocumentGrid } from "@/components/DocumentGrid";
import type { InnerPageData } from "@/data/innerPages";

export function InnerPageContent({
  page,
  fallbackDescription,
}: {
  page?: InnerPageData;
  fallbackDescription?: string;
}) {
  const blocks = page?.blocks ?? [];
  const docs = page?.docs ?? [];

  return (
    <section className="py-12 sm:py-16 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {blocks.length > 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-10 shadow-sm space-y-4">
            {blocks.map((block, idx) => {
              if (block.tag === "h1" || block.tag === "h2") {
                return (
                  <h2
                    key={idx}
                    className="font-serif text-2xl sm:text-3xl font-semibold text-slate-950 pt-2 first:pt-0"
                  >
                    {block.text}
                  </h2>
                );
              }
              if (block.tag === "h3" || block.tag === "h4" || block.tag === "h5" || block.tag === "h6") {
                return (
                  <h3
                    key={idx}
                    className="text-lg font-semibold text-[#0b162c] pt-2 first:pt-0"
                  >
                    {block.text}
                  </h3>
                );
              }
              if (block.tag === "li") {
                return (
                  <div key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-[#9e7720] shrink-0 mt-1" />
                    <span>{block.text}</span>
                  </div>
                );
              }
              return (
                <p key={idx} className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {block.text}
                </p>
              );
            })}
          </div>
        ) : (
          fallbackDescription && (
            <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-10 shadow-sm">
              <p className="text-base text-slate-600 leading-relaxed">{fallbackDescription}</p>
            </div>
          )
        )}

        {docs.length > 0 && <DocumentGrid docs={docs} />}
      </div>
    </section>
  );
}
