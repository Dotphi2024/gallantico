import Image from "next/image";
import { ADDITIONAL_TEAM, TEAM_LEADERSHIP } from "@/data/galactico";

export function TeamSection() {
  const [chairman, ...directors] = TEAM_LEADERSHIP;

  return (
    <section id="team" className="py-20 sm:py-24 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#9e7720] font-semibold">
              Leadership
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-slate-950 tracking-tight">
              Our Dedicated Team
            </h2>
          </div>
        </div>

        {/* Chairman Spotlight */}
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm mb-8">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center">
            <div className="md:col-span-4 relative h-80 md:h-96 bg-[#0b162c]">
              {chairman.image && (
                <Image
                  src={chairman.image}
                  alt={`${chairman.name} — ${chairman.role}`}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              )}
            </div>

            <div className="md:col-span-8 p-8 sm:p-10 lg:p-12 space-y-5">
              <div>
                <span className="inline-block rounded-full bg-amber-50 border border-amber-200/80 px-3 py-1 text-xs font-semibold text-[#9e7720]">
                  {chairman.role}
                </span>
                <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-slate-950">
                  {chairman.name}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
                {chairman.bio}
              </p>
            </div>
          </div>
        </div>

        {/* Directors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {directors.map((member) => (
            <div
              key={member.name}
              className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-12 w-12 rounded-xl bg-[#0b162c] text-[#d9b55b] font-serif font-bold text-lg flex items-center justify-center shrink-0">
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-950">{member.name}</h3>
                    <p className="text-xs font-semibold text-[#9e7720]">{member.role}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Key Team Members */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-white px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
            <span className="font-semibold text-slate-900">Key Team Members:</span>
            {ADDITIONAL_TEAM.map((name, idx) => (
              <span key={name}>
                {name}
                {idx < ADDITIONAL_TEAM.length - 1 ? " • " : ""}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
