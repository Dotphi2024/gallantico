export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  href: string;
  iconName:
    | "Landmark"
    | "Scale"
    | "GitMerge"
    | "Briefcase"
    | "ShieldCheck"
    | "Building2"
    | "TrendingUp"
    | "Award"
    | "FileCheck2";
}

export interface TeamMember {
  name: string;
  role: string;
  image?: string;
  initials: string;
  bio: string;
}

export const COMPANY_INFO = {
  name: "Galactico Corporate Services Limited",
  shortName: "Galactico Corp",
  alias: "Galactico Capital",
  tagline: "Limitless Minds",
  heroQuote: "Money Doesn’t Come Without Care",
  heroSubQuote:
    "Finding your next Financial Advisor is as easy as counting from one to five.",
  registrationBadge: "SEBI Registered Category I Merchant Banker",
  sebiRegNo: "INM000012519",
  bseCode: "542802",
  experienceYears: "15+",
  introParagraph:
    "Galactico Corporate Services Limited is a SEBI Registered Category I Merchant Banker, with hands-on experience in the field of Corporate Valuations and Listing and has been promoted mainly with an objective to meet the drastic need of professional advice to SMEs and Startups looking to access growth capital and expand their business horizons. We cater to a diverse clientele of domestic and institutional clients. We have a strong management team with deep experience in the area of issue management, focused on wealth creation in the long run.",
  guidanceHeadline: "Spend more time in what you do best. Leave the rest to us.",
  guidanceSubtext:
    "With over 15 years of experience we'll ensure you always get the best guidance. We're with you every step of the way.",
  address:
    "Office No. 68, 6th Floor, Business Bay, Shri Hari Kute Marg, Tidke Colony, Nashik (MH) - 422002",
  email: "info@galacticocorp.com",
  phone: "0253-2952456",
  disclaimer:
    "The content in this website is provided for informational purposes only. No material should be considered as investment advice directly, indirectly, implicitly, or in any manner whatsoever. Past performance is not an indicator of future performance. Galactico Corporate Services Ltd. accepts no liability whatsoever for any direct or consequential loss or damage arising from any use of any information in this website. The information and content in this website is subject to change without notice.",
  copyright: "Copyright © Galactico Corporate Services Limited. All rights reserved.",
};

export const ARCHIVE_STATS = [
  { label: "Cumulative Years Of Experience", value: "75+", sub: "Combined Leadership Expertise" },
  { label: "Number of Assignments", value: "300+", sub: "Completed Mandates" },
  { label: "Sectors Served", value: "20+", sub: "Diverse Industries" },
  { label: "Team Strength", value: "25+", sub: "Finance & Legal Professionals" },
];

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Introduction", href: "/about" },
      { label: "Team", href: "/team" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "IPO / Rights Issue / FPO", href: "/services/ipo-rights-issue-fpo" },
      { label: "Corporate Valuations", href: "/services/corporate-valuations" },
      { label: "Mergers – Amalgamations", href: "/services/mergers-amalgamations" },
      { label: "Corporate Advisory", href: "/services/corporate-advisory" },
      {
        label: "Open Offers / Buy Backs / Delisting",
        href: "/services/open-offers-buy-backs-delisting",
      },
      { label: "QIB Placement", href: "/services/qib-placement" },
      { label: "Capital Market Services", href: "/services/capital-market-services" },
      { label: "ESOP Advisory & Management", href: "/services/esop-advisory-management" },
      { label: "Secretarial Compliances", href: "/services/secretarial-compliances" },
    ],
  },
  {
    label: "Investors",
    href: "/investors",
    children: [
      { label: "Code and Policies", href: "/investors/code-and-policies" },
      { label: "Corporate Governance", href: "/investors/corporate-governance" },
      { label: "Corporate Services", href: "/investors/corporate-services" },
      { label: "Investor Relations", href: "/investors/investor-relations" },
      { label: "Board Meeting Intimation", href: "/investors/board-meeting-intimation" },
      { label: "Board Meeting Outcome", href: "/investors/board-meeting-outcome" },
      { label: "Investor Grievance", href: "/investors/investor-grievance" },
      { label: "Annual Reports", href: "/investors/annual-reports" },
      { label: "Shareholding Pattern", href: "/investors/shareholding-pattern" },
      { label: "Prospectus", href: "/investors/prospectus" },
      { label: "Track Record", href: "/investors/track-record" },
      { label: "Right Issue", href: "/investors/right-issue" },
      { label: "Preferential Issue", href: "/investors/preferential-issue" },
      { label: "Secretarial Reports", href: "/investors/secretarial-reports" },
      { label: "Annual Return", href: "/investors/annual-return" },
    ],
  },
  {
    label: "Offer Documents",
    href: "/offer-documents",
    children: [
      { label: "Take Over or Open Offers", href: "/offer-documents/take-over-or-open-offers" },
      { label: "Public Issue", href: "/offer-documents/public-issue" },
    ],
  },
  {
    label: "Knowledge Hub",
    href: "/knowledge-hub",
    children: [
      { label: "Regulatory Updates", href: "/knowledge-hub/regulatory-updates" },
      { label: "Articles", href: "/knowledge-hub/articles" },
      { label: "Presentations", href: "/knowledge-hub/presentations" },
      { label: "Publications", href: "/knowledge-hub/publications" },
      { label: "Webinars", href: "/knowledge-hub/webinars" },
      { label: "Newsletters", href: "/knowledge-hub/newsletters" },
    ],
  },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "ipo-rights-issue-fpo",
    title: "IPO / Rights Issue / FPO",
    category: "Issue Management",
    description:
      "The Company is planning to focus in a big way on these activities and will be assisting SMEs and enterprises in accessing public capital markets.",
    href: "/services/ipo-rights-issue-fpo",
    iconName: "Landmark",
  },
  {
    id: "corporate-valuations",
    title: "Corporate Valuations",
    category: "Valuation Advisory",
    description:
      "Knowing what a business is worth and what determines its value is a prerequisite for intelligent decision making and regulatory compliance.",
    href: "/services/corporate-valuations",
    iconName: "Scale",
  },
  {
    id: "mergers-amalgamations",
    title: "Mergers – Amalgamations",
    category: "Restructuring",
    description:
      "These tools are more common in developing countries like India. Amalgamation and merger structuring for strategic growth and consolidation.",
    href: "/services/mergers-amalgamations",
    iconName: "GitMerge",
  },
  {
    id: "corporate-advisory",
    title: "Corporate Advisory",
    category: "Strategic Finance",
    description:
      "We understand the dynamic flows that shape the needs and policies of the corporate world, delivering tailored financial advisory.",
    href: "/services/corporate-advisory",
    iconName: "Briefcase",
  },
  {
    id: "open-offers-buy-backs-delisting",
    title: "Open Offers / Buy Backs / Delisting",
    category: "Takeover & Exit",
    description:
      "The focus of the Company on these activities is more with a view to serve our existing and listed corporate clientele with end-to-end execution.",
    href: "/services/open-offers-buy-backs-delisting",
    iconName: "ShieldCheck",
  },
  {
    id: "qib-placement",
    title: "QIB Placement",
    category: "Institutional Capital",
    description:
      "GCSL foresees big opportunity in this area and looks at it as more competitive vis-à-vis traditional institutional fund-raising.",
    href: "/services/qib-placement",
    iconName: "Building2",
  },
  {
    id: "capital-market-services",
    title: "Capital Market Services",
    category: "Market Access",
    description:
      "Our excellently positioned Team assists the listed companies in planning and executing capital market transactions and compliances.",
    href: "/services/capital-market-services",
    iconName: "TrendingUp",
  },
  {
    id: "esop-advisory-management",
    title: "ESOP Advisory & Management",
    category: "Equity Incentives",
    description:
      "Galactico Corporate Services Limited is the destination for all your ESOP related needs, from structuring to regulatory administration.",
    href: "/services/esop-advisory-management",
    iconName: "Award",
  },
  {
    id: "secretarial-compliances",
    title: "Secretarial Compliances",
    category: "Governance",
    description:
      "We strive to cater to client’s need for any venture in the most suitable manner. We shall take care of statutory and secretarial governance.",
    href: "/services/secretarial-compliances",
    iconName: "FileCheck2",
  },
];

export const TEAM_LEADERSHIP: TeamMember[] = [
  {
    name: "Vipul Lathi",
    role: "Chairman, Managing Director & CFO",
    image: "/images/vipul-lathi.jpg",
    initials: "VL",
    bio: "A Qualified Chartered Accountant by profession with vast experience of more than 10 years in handling IPOs, Rights Issues, and Private Placements. He holds Masters in Law and Masters in Construction Management, with deep expertise in Merchant Banking, Debt Structuring, Debt Syndication, Valuations, Due Diligence, Takeovers, Buybacks, and Mergers & Demergers.",
  },
  {
    name: "Mr. Sandeep Palwe",
    role: "Director",
    image: "/images/team/WhatsApp-Image-2026-05-27-at-2.17.43-PM-ro2k11rka6zshteuh8u4y0iovxk8ivcxlob274m200.jpeg",
    initials: "SP",
    bio: "Mr. Sandeep Palwe is a Director of our company. He has completed Bachelor of Science from University of Pune. He has vast business experience and has been the main guiding force behind the growth, industry network development, and business strategy of our company.",
  },
  {
    name: "Mrs. Charushila Lathi",
    role: "Executive Non-Independent Director",
    image: "/images/team/WhatsApp-Image-2026-05-27-at-2.26.07-PM-ro2ki6dotifw20j6gndedox2kp50sbcumg9l0n7sm8.jpeg",
    initials: "CL",
    bio: "Mrs. Charushila Lathi is Executive Non-Independent Director of our Company. She holds an MBA in Marketing from Sapkal Knowledge Hub and a B.Tech in Biotechnology from Padmashree Dr. D. Y. Patil University, bringing experience in retail operations and executive public relations.",
  },
];

export const ADDITIONAL_TEAM = [
  "Vishal Sancheti (CEO)",
  "Krishna Rathi (Independent Director)",
  "Nilam Ghundiyal (Independent Director)",
  "Pooja Rathi (Company Secretary & Compliance Officer)",
  "Rohit Joisar",
  "Laxmikant Bhakre",
  "Vignesh Palkar",
];

export interface ClientItem {
  name: string;
  logo: string;
}

export const CLIENTS: ClientItem[] = [
  { name: "Atal Realtech Private Limited", logo: "/images/clients/1.-Atal-Realtech.png" },
  { name: "Poddar Housing and Development Limited", logo: "/images/clients/Poddar.png" },
  { name: "Precision Automation and Robotics India Limited", logo: "/images/clients/5.-Pari.png" },
  { name: "CMA CGM Logistics India Private Limited", logo: "/images/clients/4.-CMA.png" },
  { name: "Charcoal Eats Food-tech Private Limited", logo: "/images/clients/3.-Charcoal.png" },
  { name: "Ceinsys Tech Limited", logo: "/images/clients/2.-Ceinsys.png" },
  { name: "Phoenix Group (Phoenix Mills)", logo: "/images/clients/Untitled-1.png" },
  { name: "Shreenath Constrowell", logo: "/images/clients/Shrees.png" },
  { name: "Satyasai Pressure Vessels Limited", logo: "/images/clients/Satyasai.png" },
  { name: "Diginotice", logo: "/images/clients/Untitled-4.png" },
  { name: "Hector Beverages Private Limited", logo: "/images/clients/Paperboat.png" },
  { name: "Inventurus Knowledge Solutions Private Limited", logo: "/images/clients/IKS.png" },
  { name: "Jaikumar Constructions Limited", logo: "/images/clients/Parksyde.png" },
  { name: "MHG Technologies Private Limited", logo: "/images/clients/MHG.png" },
  { name: "Parthiv Capital Advisory Private Limited", logo: "/images/clients/Parthiv-Capital.png" },
  { name: "Saar Loha Advanced Materials Private Limited", logo: "/images/clients/Start-Loha.png" },
  { name: "Pensieve Health Private Limited", logo: "/images/clients/Weikfield.png" },
  { name: "IDFC First Bank", logo: "/images/clients/IDFC.jpg" },
  { name: "IDFC First Bharat", logo: "/images/clients/Untitled-37.jpg" },
];

export const REGULATORY_LINKS = [
  { name: "SEBI", fullName: "Securities and Exchange Board of India", href: "https://www.sebi.gov.in/" },
  { name: "BSE", fullName: "Bombay Stock Exchange", href: "https://www.bseindia.com/" },
  { name: "BSE Startup", fullName: "BSE Startups Platform", href: "https://www.bsestartups.com/" },
  { name: "NSE", fullName: "National Stock Exchange", href: "https://www.nseindia.com/" },
  { name: "MCA", fullName: "Ministry of Corporate Affairs", href: "https://www.mca.gov.in/" },
];

export const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Offer Documents", href: "/offer-documents" },
  { label: "Contact", href: "/contact" },
];

export const USEFUL_LINKS = [
  { label: "BSE", href: "https://www.bseindia.com/" },
  { label: "NSE", href: "https://www.nseindia.com/" },
  { label: "SEBI", href: "https://www.sebi.gov.in/" },
  { label: "MCA", href: "https://www.mca.gov.in/" },
  { label: "Careers", href: "/careers" },
];
