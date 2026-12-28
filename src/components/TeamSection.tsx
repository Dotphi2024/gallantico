import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ADDITIONAL_TEAM, TEAM_LEADERSHIP } from "@/data/galactico";

export function TeamSection() {
  const [chairman, ...directors] = TEAM_LEADERSHIP;

  return (
    <section id="team" className="py-12 sm:py-16 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-1 w-8 rounded-full bg-[#c59b38]" />
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#9e7720] font-semibold">
                Leadership
              </p>
            </div>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-slate-950 tracking-tight">
              Our Dedicated Team
            </h2>
          </div>
          <Link
            href="/team"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b162c] hover:text-[#9e7720] transition-colors"
          >
            <span>View Full Team (10 Members)</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Chairman Executive Spotlight (Dark Navy Contrast Card) */}
        <div className="rounded-2xl border border-[#0b162c] bg-[#060d1a] text-white overflow-hidden shadow-xl mb-6">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center">
            <div className="md:col-span-4 relative h-72 md:h-96 bg-[#0b162c] overflow-hidden">
              {chairman.image && (
                <Image
                  src={chairman.image}
                  alt={`${chairman.name} — ${chairman.role}`}
                  fill
                  className="object-cover object-top hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              )}
            </div>

            <div className="md:col-span-8 p-7 sm:p-10 space-y-4">
              <div>
                <span className="inline-block rounded-full bg-[#d9b55b]/15 border border-[#d9b55b]/40 px-3.5 py-1 text-xs font-semibold text-[#f0d48a]">
                  {chairman.role}
                </span>
                <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-white">
                  {chairman.name}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
                {chairman.bio}
              </p>
            </div>
          </div>
        </div>

        {/* Directors Grid with Real /demo/ Portraits */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {directors.map((member) => (
            <div
              key={member.name}
              className="group rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:border-[#c59b38] hover:shadow-lg transition-all flex flex-col sm:flex-row"
            >
              {member.image && (
                <div className="relative h-56 sm:h-auto sm:w-44 shrink-0 bg-[#0b162c] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, 176px"
                  />
                </div>
              )}

              <div className="p-6 flex flex-col justify-center">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9e7720]">
                  {member.role}
                </span>
                <h3 className="mt-1 text-lg font-semibold text-slate-950">{member.name}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Key Team Members */}
        <div className="mt-5 rounded-xl border border-slate-200 bg-white px-6 py-4 flex flex-wrap items-center justify-between gap-4 shadow-xs">
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
            <span className="font-semibold text-slate-950">Key Team Members:</span>
            {ADDITIONAL_TEAM.map((name, idx) => (
              <span key={name} className="inline-flex items-center">
                <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-800">
                  {name}
                </span>
                {idx < ADDITIONAL_TEAM.length - 1 ? <span className="mx-1" /> : null}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
