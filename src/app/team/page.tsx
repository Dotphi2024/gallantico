import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { PageBanner } from "@/components/PageBanner";
import { ContactAndNewsletter } from "@/components/ContactAndNewsletter";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

interface DemoTeamMember {
  name: string;
  role: string;
  image: string;
  bio?: string[];
}

const DEMO_TEAM_MEMBERS: DemoTeamMember[] = [
  {
    name: "Vipul Lathi",
    role: "Chairman, Managing Director & CFO",
    image: "/images/vipul-lathi.jpg",
    bio: [
      "A Qualified Chartered Accountant by profession with vast experience of more than 10 years in handling IPOs, Rights Issues, and Private Placements. He holds Masters in Law and Masters in Construction Management, with deep expertise in Merchant Banking, Debt Structuring, Debt Syndication, Valuations, Due Diligence, Takeovers, Buybacks, and Mergers & Demergers.",
    ],
  },
  {
    name: "Vishal Sancheti",
    role: "Chief Executive Officer",
    image: "/images/team/Vishal.jpg",
  },
  {
    name: "Mr. Sandeep Palwe",
    role: "Director",
    image: "/images/team/WhatsApp-Image-2026-05-27-at-2.17.43-PM-ro2k11rka6zshteuh8u4y0iovxk8ivcxlob274m200.jpeg",
    bio: [
      "Mr. Sandeep Palwe is a Director of our company. He has completed Bachelor of Science from University of Pune. He has vast business experience. He has been the main guiding force behind the growth and business strategy of our company. His functional responsibility is developing industry networks for further business development, and he has been instrumental in the consistent growth of our Company’s performance.",
    ],
  },
  {
    name: "Mrs. Charushila Lathi",
    role: "Executive Non-Independent Director",
    image: "/images/team/WhatsApp-Image-2026-05-27-at-2.26.07-PM-ro2ki6dotifw20j6gndedox2kp50sbcumg9l0n7sm8.jpeg",
    bio: [
      "Mrs. Charushila Lathi is Executive Non-Independent Director of our Company. She has completed Master of Business Administration in Marketing from Sapkal Knowledge Hub and Bachelor of Technology in Biotechnology from Padmashree Dr. D. Y. Patil University. She has been a part of project of Understanding Retail Store Operations with Big Bazar and works in Executive Public Relations.",
    ],
  },
  {
    name: "Krishna Rathi",
    role: "Independent Director",
    image: "/images/team/krishna_rathi-1-768x809.jpg",
  },
  {
    name: "Nilam Ghundiyal",
    role: "Independent Director",
    image: "/images/team/Nilam.jpg",
  },
  {
    name: "Pooja Rathi",
    role: "Company Secretary and Compliance Officer",
    image: "/images/team/WhatsApp-Image-2026-05-27-at-2.26.06-PM-ro2kcvkga56ol68ceuw4tj2hzh9idrbc87u0lh2ppc.jpeg",
    bio: [
      "Pooja Rathi, aged 38, is a Commerce graduate (B.Com) and a Postgraduate in Economics (M.A.) from Nagpur University. She has also completed the Company Secretary program from the Institute of Company Secretaries of India (ICSI).",
      "With over 10 years of professional experience as a Company Secretary, she has developed strong expertise in secretarial compliance, corporate governance, and due diligence.",
    ],
  },
  {
    name: "Rohit Joisar",
    role: "Leadership & Advisory Team",
    image: "/images/team/WhatsApp-Image-2026-06-11-at-2.11.18-PM-rossecoxvyqmqefk3rlzpwvmqx6hqsapspcyd8gzhc.jpeg",
  },
  {
    name: "Laxmikant Bhakre",
    role: "Leadership & Advisory Team",
    image: "/images/team/WhatsApp-Image-2023-11-16-at-11.11.42-AM-768x618.jpeg",
  },
  {
    name: "Vignesh Palkar",
    role: "Leadership & Advisory Team",
    image: "/images/team/WhatsApp-Image-2026-06-11-at-2.15.39-PM-rossf3y9e5ry33byole687zzz3g4y0axkga1a9ckgw.jpeg",
  },
];

export default function TeamPage() {
  const [chairman, ...members] = DEMO_TEAM_MEMBERS;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-slate-50">
        <PageBanner
          eyebrow="Leadership & Governance"
          title="Our Dedicated Team"
          description="Board of Directors, Key Managerial Personnel, and Advisory Professionals at Galactico Corporate Services Limited."
          breadcrumb="Team"
          parentBreadcrumb={{ label: "About Us", href: "/about" }}
        />

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            {/* Chairman Spotlight */}
            <div className="rounded-2xl border border-[#0b162c] bg-[#060d1a] text-white overflow-hidden shadow-xl">
              <div className="grid grid-cols-1 md:grid-cols-12 items-center">
                <div className="md:col-span-4 relative h-72 md:h-96 bg-[#0b162c] overflow-hidden">
                  <Image
                    src={chairman.image}
                    alt={`${chairman.name} — ${chairman.role}`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                <div className="md:col-span-8 p-7 sm:p-10 space-y-4">
                  <div>
                    <span className="inline-block rounded-full bg-[#d9b55b]/15 border border-[#d9b55b]/40 px-3.5 py-1 text-xs font-semibold text-[#f0d48a]">
                      {chairman.role}
                    </span>
                    <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-white">
                      {chairman.name}
                    </h2>
                  </div>

                  {chairman.bio?.map((paragraph, i) => (
                    <p
                      key={i}
                      className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Remaining Board & Team Grid with Photos */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {members.map((member) => (
                <div
                  key={member.name}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs hover:border-[#c59b38] hover:shadow-lg transition-all flex flex-col"
                >
                  <div className="relative h-64 w-full bg-[#0b162c] overflow-hidden">
                    <Image
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col space-y-2.5">
                    <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-[#9e7720]">
                      {member.role}
                    </span>
                    <h3 className="text-lg font-semibold text-slate-950">{member.name}</h3>
                    {member.bio?.map((paragraph, i) => (
                      <p key={i} className="text-sm text-slate-600 leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContactAndNewsletter />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
