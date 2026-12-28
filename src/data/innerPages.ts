export interface ContentBlock {
  tag: string;
  text: string;
}

export interface DocumentLink {
  label: string;
  url: string;
}

export interface InnerPageData {
  slug: string;
  title: string;
  sourceUrl: string;
  blocks: ContentBlock[];
  docs: DocumentLink[];
}

export const INNER_PAGES: Record<string, InnerPageData> = {
  "about": {
    "slug": "about",
    "title": "Limitless Minds",
    "sourceUrl": "https://galacticocorp.com/demo/limitless-minds/",
    "blocks": [
      {
        "tag": "p",
        "text": "Galactico Corporate Services Limited (GCSL), a group of dedicated, research oriented and skilled professionals is pioneer in delivering innovative and distinguished corporate business solutions through a unique model of integrated legal and financial consulting services since 2015."
      },
      {
        "tag": "p",
        "text": "The Group offers Investment Banking, Transaction Advisory, Valuation and Business Modeling services through Galactico Corporate Services Limited, a SEBI Registered (Category-I) Merchant Banker."
      },
      {
        "tag": "p",
        "text": "The Group with its focus on serving the clients with utmost efficiency, integrates its knowledge and expertise with Information Technology to customize the products and offers path breaking solutions to meet their business strategies. The Group has expertise in dealing with complicated transactions and has completed more than 300 assignments of over 30 varied sectors PAN India. High Integrity and confidentiality in dealing with clients and assignments undertaken is deeply inculcated in the team"
      },
      {
        "tag": "h1",
        "text": "Why Us"
      },
      {
        "tag": "h1",
        "text": "Client Centric Approach"
      },
      {
        "tag": "h1",
        "text": "Proficient Solutions to Complex Problems"
      },
      {
        "tag": "h1",
        "text": "Ethical Business Practices"
      },
      {
        "tag": "h1",
        "text": "Dedicated and Motivated Team"
      },
      {
        "tag": "h1",
        "text": "Leveraging Innovation in Products and Services"
      },
      {
        "tag": "h1",
        "text": "Research Driven Approach"
      },
      {
        "tag": "h1",
        "text": "Our Vision"
      },
      {
        "tag": "h1",
        "text": "Our Mission"
      },
      {
        "tag": "h1",
        "text": "Integrity"
      },
      {
        "tag": "h1",
        "text": "Client Satisfaction"
      },
      {
        "tag": "h1",
        "text": "Innovation"
      }
    ],
    "docs": [
      {
        "label": "Download Brochure",
        "url": "https://galacticocorp.com/wp-content/uploads/2021/02/Brochure.pdf"
      }
    ]
  },
  "team": {
    "slug": "team",
    "title": "Team",
    "sourceUrl": "https://galacticocorp.com/demo/team/",
    "blocks": [
      {
        "tag": "h1",
        "text": "Our Dedicated Team"
      },
      {
        "tag": "h4",
        "text": "Vipul Lathi"
      },
      {
        "tag": "h4",
        "text": "Chairman, Managing Director & CFO"
      },
      {
        "tag": "h4",
        "text": "Krishna Rathi"
      },
      {
        "tag": "h4",
        "text": "Independent Director"
      },
      {
        "tag": "h4",
        "text": "Nilam Ghundiyal"
      },
      {
        "tag": "h4",
        "text": "Vishal Sancheti"
      },
      {
        "tag": "h4",
        "text": "Chief Executive Officer,"
      },
      {
        "tag": "h4",
        "text": "Rohit Joisar"
      },
      {
        "tag": "h4",
        "text": "Laxmikant Bhakre"
      },
      {
        "tag": "h4",
        "text": "Pooja Rathi​​"
      },
      {
        "tag": "h4",
        "text": "Company Secretary and Compliance Officer"
      },
      {
        "tag": "p",
        "text": "Pooja Rathi, aged 38, is a Commerce graduate (B.Com) and a Postgraduate in Economics (M.A.) from Nagpur University. She has also completed the Company Secretary program from the Institute of Company Secretaries of India (ICSI)."
      },
      {
        "tag": "p",
        "text": "With over 10 years of professional experience as a Company Secretary, she has developed strong expertise in secretarial compliance, corporate governance, and due diligence."
      },
      {
        "tag": "h4",
        "text": "Mr. Sandeep Palwe"
      },
      {
        "tag": "h4",
        "text": "Director"
      },
      {
        "tag": "p",
        "text": "Mr. Sandeep Palwe Director of our company. He has completed Bachelor of Science from University of Pune. He has vast business experience. He has been the main guiding force behind the growth and business strategy of our company. His functional responsibility is developing industry networks for further business development. He has significant industry experience and has been instrumental in the consistent growth of our Company’s performance."
      },
      {
        "tag": "h4",
        "text": "Mrs. Charushila Lathi​"
      },
      {
        "tag": "p",
        "text": "Mrs. Charushila Lathi Executive Non Independent Director of our Company. She has completed Master of Business Administration in Marketing from Sapkal Knowledge Hub and Bachelor of Technology in Biotechnology from Padmashree Dr. D. Y. Patil University. She has been a part of project of Understanding Retail Store Operations with Big Bazar. Currently she is working at Construction Company as Executive- public relations."
      },
      {
        "tag": "h4",
        "text": "Vignesh Palkar"
      }
    ],
    "docs": []
  },
  "ipo-rights-issue-fpo": {
    "slug": "ipo-rights-issue-fpo",
    "title": "IPO / RIGHTS ISSUE / FPO",
    "sourceUrl": "https://galacticocorp.com/demo/ipo-rights-issue-fpo/",
    "blocks": [
      {
        "tag": "li",
        "text": "IPO / Rights Issue / FPO"
      },
      {
        "tag": "li",
        "text": "Corporate Valuations"
      },
      {
        "tag": "li",
        "text": "Mergers – Amalgamations"
      },
      {
        "tag": "li",
        "text": "Corporate Advisory"
      },
      {
        "tag": "li",
        "text": "Open Offers / Buy Backs / Delisting"
      },
      {
        "tag": "li",
        "text": "QIB Placement"
      },
      {
        "tag": "li",
        "text": "Capital Market Services"
      },
      {
        "tag": "li",
        "text": "ESOP Advisory & Management"
      },
      {
        "tag": "li",
        "text": "Secretarial Compliances"
      },
      {
        "tag": "h1",
        "text": "IPO / RIGHTS ISSUE / FPO"
      }
    ],
    "docs": []
  },
  "corporate-valuations": {
    "slug": "corporate-valuations",
    "title": "Corporate Valuations",
    "sourceUrl": "https://galacticocorp.com/demo/corporate-valuations/",
    "blocks": [
      {
        "tag": "li",
        "text": "IPO / Rights Issue / FPO"
      },
      {
        "tag": "li",
        "text": "Corporate Valuations"
      },
      {
        "tag": "li",
        "text": "Mergers – Amalgamations"
      },
      {
        "tag": "li",
        "text": "Corporate Advisory"
      },
      {
        "tag": "li",
        "text": "Open Offers / Buy Backs / Delisting"
      },
      {
        "tag": "li",
        "text": "QIB Placement"
      },
      {
        "tag": "li",
        "text": "Capital Market Services"
      },
      {
        "tag": "li",
        "text": "ESOP Advisory & Management"
      },
      {
        "tag": "li",
        "text": "Secretarial Compliances"
      },
      {
        "tag": "h1",
        "text": "CORPORATE VALUATIONS / FAIRNESS OPINION"
      }
    ],
    "docs": []
  },
  "mergers-amalgamations": {
    "slug": "mergers-amalgamations",
    "title": "Mergers – Amalgamations",
    "sourceUrl": "https://galacticocorp.com/demo/mergers-amalgamations/",
    "blocks": [
      {
        "tag": "li",
        "text": "IPO / Rights Issue / FPO"
      },
      {
        "tag": "li",
        "text": "Corporate Valuations"
      },
      {
        "tag": "li",
        "text": "Mergers – Amalgamations"
      },
      {
        "tag": "li",
        "text": "Corporate Advisory"
      },
      {
        "tag": "li",
        "text": "Open Offers / Buy Backs / Delisting"
      },
      {
        "tag": "li",
        "text": "QIB Placement"
      },
      {
        "tag": "li",
        "text": "Capital Market Services"
      },
      {
        "tag": "li",
        "text": "ESOP Advisory & Management"
      },
      {
        "tag": "li",
        "text": "Secretarial Compliances"
      },
      {
        "tag": "h1",
        "text": "Amalgamation, Demergers or Corporate Restructuring"
      },
      {
        "tag": "p",
        "text": "The GCSL Advisory team engages with clients on an ongoing basis, building a deep understanding of client aspirations and strategic fit to the company. With independent advice based on deep sector knowledge and relationships with large and mid-sized corporate clients, our advisors are continually identifying and investigating opportunities in the best interests of our clients. We have a dedicated team to facilitate ongoing interaction with listed as well as unlisted companies across sectors."
      }
    ],
    "docs": []
  },
  "corporate-advisory": {
    "slug": "corporate-advisory",
    "title": "Corporate Advisory",
    "sourceUrl": "https://galacticocorp.com/demo/corporate-advisory/",
    "blocks": [
      {
        "tag": "li",
        "text": "IPO / Rights Issue / FPO"
      },
      {
        "tag": "li",
        "text": "Corporate Valuations"
      },
      {
        "tag": "li",
        "text": "Mergers – Amalgamations"
      },
      {
        "tag": "li",
        "text": "Corporate Advisory"
      },
      {
        "tag": "li",
        "text": "Open Offers / Buy Backs / Delisting"
      },
      {
        "tag": "li",
        "text": "QIB Placement"
      },
      {
        "tag": "li",
        "text": "Capital Market Services"
      },
      {
        "tag": "li",
        "text": "ESOP Advisory & Management"
      },
      {
        "tag": "li",
        "text": "Secretarial Compliances"
      }
    ],
    "docs": []
  },
  "open-offers-buy-backs-delisting": {
    "slug": "open-offers-buy-backs-delisting",
    "title": "OPEN OFFERS / BUY BACKS / DELISTING",
    "sourceUrl": "https://galacticocorp.com/demo/open-offers-buy-backs-delisting/",
    "blocks": [
      {
        "tag": "li",
        "text": "IPO / Rights Issue / FPO"
      },
      {
        "tag": "li",
        "text": "Corporate Valuations"
      },
      {
        "tag": "li",
        "text": "Mergers – Amalgamations"
      },
      {
        "tag": "li",
        "text": "Corporate Advisory"
      },
      {
        "tag": "li",
        "text": "Open Offers / Buy Backs / Delisting"
      },
      {
        "tag": "li",
        "text": "QIB Placement"
      },
      {
        "tag": "li",
        "text": "Capital Market Services"
      },
      {
        "tag": "li",
        "text": "ESOP Advisory & Management"
      },
      {
        "tag": "li",
        "text": "Secretarial Compliances"
      },
      {
        "tag": "h1",
        "text": "OPEN OFFERS / BUY BACKS / DELISTING"
      }
    ],
    "docs": []
  },
  "qib-placement": {
    "slug": "qib-placement",
    "title": "QIB PLACEMENT",
    "sourceUrl": "https://galacticocorp.com/demo/qib-placement/",
    "blocks": [
      {
        "tag": "li",
        "text": "IPO / Rights Issue / FPO"
      },
      {
        "tag": "li",
        "text": "Corporate Valuations"
      },
      {
        "tag": "li",
        "text": "Mergers – Amalgamations"
      },
      {
        "tag": "li",
        "text": "Corporate Advisory"
      },
      {
        "tag": "li",
        "text": "Open Offers / Buy Backs / Delisting"
      },
      {
        "tag": "li",
        "text": "QIB Placement"
      },
      {
        "tag": "li",
        "text": "Capital Market Services"
      },
      {
        "tag": "li",
        "text": "ESOP Advisory & Management"
      },
      {
        "tag": "li",
        "text": "Secretarial Compliances"
      },
      {
        "tag": "h1",
        "text": "QIB PLACEMENT"
      },
      {
        "tag": "p",
        "text": "GCSL foresee big opportunity in this area and looks at it as more competitive vis-à-vis overseas issuances of Depository receipts on cost as well as time aspect. The company, its promoters and key personnel’s have excellent contacts for executing QIP mandates. Over the years promoters & employees of GCSL have established contacts with several leading Domestic Financial Institutions, Banks, Mutual Funds and Foreign Institutional Investors (FIIs) which will help in transactions closure."
      }
    ],
    "docs": []
  },
  "capital-market-services": {
    "slug": "capital-market-services",
    "title": "CAPITAL MARKET SERVICES",
    "sourceUrl": "https://galacticocorp.com/demo/capital-market-services/",
    "blocks": [
      {
        "tag": "li",
        "text": "IPO / Rights Issue / FPO"
      },
      {
        "tag": "li",
        "text": "Corporate Valuations"
      },
      {
        "tag": "li",
        "text": "Mergers – Amalgamations"
      },
      {
        "tag": "li",
        "text": "Corporate Advisory"
      },
      {
        "tag": "li",
        "text": "Open Offers / Buy Backs / Delisting"
      },
      {
        "tag": "li",
        "text": "QIB Placement"
      },
      {
        "tag": "li",
        "text": "Capital Market Services"
      },
      {
        "tag": "li",
        "text": "ESOP Advisory & Management"
      },
      {
        "tag": "li",
        "text": "Secretarial Compliances"
      },
      {
        "tag": "h1",
        "text": "CAPITAL mARKET SERVICES"
      }
    ],
    "docs": []
  },
  "esop-advisory-management": {
    "slug": "esop-advisory-management",
    "title": "ESOP ADVISORY & MANAGEMENT",
    "sourceUrl": "https://galacticocorp.com/demo/esop-advisory-management/",
    "blocks": [
      {
        "tag": "li",
        "text": "IPO / Rights Issue / FPO"
      },
      {
        "tag": "li",
        "text": "Corporate Valuations"
      },
      {
        "tag": "li",
        "text": "Mergers – Amalgamations"
      },
      {
        "tag": "li",
        "text": "Corporate Advisory"
      },
      {
        "tag": "li",
        "text": "Open Offers / Buy Backs / Delisting"
      },
      {
        "tag": "li",
        "text": "QIB Placement"
      },
      {
        "tag": "li",
        "text": "Capital Market Services"
      },
      {
        "tag": "li",
        "text": "ESOP Advisory & Management"
      },
      {
        "tag": "li",
        "text": "Secretarial Compliances"
      },
      {
        "tag": "h1",
        "text": "ESOP ADVISORY & MANAGEMENT"
      }
    ],
    "docs": []
  },
  "secretarial-compliances": {
    "slug": "secretarial-compliances",
    "title": "Secretarial Compliances",
    "sourceUrl": "https://galacticocorp.com/demo/secretarial-compliances/",
    "blocks": [
      {
        "tag": "li",
        "text": "IPO / Rights Issue / FPO"
      },
      {
        "tag": "li",
        "text": "Corporate Valuations"
      },
      {
        "tag": "li",
        "text": "Mergers – Amalgamations"
      },
      {
        "tag": "li",
        "text": "Corporate Advisory"
      },
      {
        "tag": "li",
        "text": "Open Offers / Buy Backs / Delisting"
      },
      {
        "tag": "li",
        "text": "QIB Placement"
      },
      {
        "tag": "li",
        "text": "Capital Market Services"
      },
      {
        "tag": "li",
        "text": "ESOP Advisory & Management"
      },
      {
        "tag": "li",
        "text": "Secretarial Compliances"
      }
    ],
    "docs": []
  },
  "careers": {
    "slug": "careers",
    "title": "Career",
    "sourceUrl": "https://galacticocorp.com/demo/career/",
    "blocks": [
      {
        "tag": "h1",
        "text": "Vacancies"
      },
      {
        "tag": "h2",
        "text": "Associate Company Secretary"
      },
      {
        "tag": "h2",
        "text": "Associate CA"
      },
      {
        "tag": "h1",
        "text": "Career"
      },
      {
        "tag": "h1",
        "text": "Submit your Resume"
      }
    ],
    "docs": []
  },
  "contact": {
    "slug": "contact",
    "title": "Contact",
    "sourceUrl": "https://galacticocorp.com/demo/contact/",
    "blocks": [
      {
        "tag": "h1",
        "text": "Galactico Corporate Services Limited"
      },
      {
        "tag": "h1",
        "text": "(A SEBI Registered Category I Merchant Banker)"
      },
      {
        "tag": "h3",
        "text": "Visit Our Office"
      },
      {
        "tag": "h3",
        "text": "Mail Us"
      },
      {
        "tag": "h3",
        "text": "Call Us"
      },
      {
        "tag": "h1",
        "text": "Our Branches"
      },
      {
        "tag": "h3",
        "text": "Nashik"
      },
      {
        "tag": "p",
        "text": "Office No. 68, 6th floor, Business Bay JITO, Shri Hari Kute Marg, Tidke Colony, Nashik-422002, Maharashtra"
      },
      {
        "tag": "h3",
        "text": "Mumbai"
      },
      {
        "tag": "p",
        "text": "408, 93 East, Galactico Corporate Services Limited, Mahakali Caves Road, Shanti Nagar, Andheri East, Mumbai, Maharashtra 400 093"
      },
      {
        "tag": "h3",
        "text": "Navi Mumbai"
      },
      {
        "tag": "p",
        "text": "701, G-Square Business Park, Plot No 25 & 26, Sector No. 30, Opposite Sanpada Railway Station, Vashi - 400 703"
      },
      {
        "tag": "h2",
        "text": "Connect with us"
      },
      {
        "tag": "h1",
        "text": "Write Your Query"
      }
    ],
    "docs": []
  },
  "take-over-or-open-offers": {
    "slug": "take-over-or-open-offers",
    "title": "Take Over or Open Offers",
    "sourceUrl": "https://galacticocorp.com/demo/take-over-or-open-offers/",
    "blocks": [
      {
        "tag": "h2",
        "text": "Public Issue"
      },
      {
        "tag": "h2",
        "text": "Take Over or Open Offers"
      },
      {
        "tag": "h3",
        "text": "Ceinsys Tech Limited - Detailed Public Statement"
      },
      {
        "tag": "h3",
        "text": "Ceinsys Tech Limited - Public Announcement"
      },
      {
        "tag": "h3",
        "text": "Ceinsys Tech Limited - Letter of Offer"
      },
      {
        "tag": "h3",
        "text": "Ceinsys Tech Limited - Draft Letter of Offer"
      },
      {
        "tag": "h3",
        "text": "iStreet Network Limited - Public Announcement"
      },
      {
        "tag": "h3",
        "text": "iStreet Network Limited - Detailed Public Announcement"
      },
      {
        "tag": "h3",
        "text": "iStreet Network Limited - Draft Letter of offer"
      },
      {
        "tag": "h3",
        "text": "iStreet Network Limited - Letter of Offer"
      }
    ],
    "docs": [
      {
        "label": "Ceinsys-Tech-Limited-Detailed-Public-Statement.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2020/08/Ceinsys-Tech-Limited-Detailed-Public-Statement.pdf"
      },
      {
        "label": "Ceinsys-Tech-Limited-Public-Announcement.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2020/08/Ceinsys-Tech-Limited-Public-Announcement.pdf"
      },
      {
        "label": "2Public_Announcement_PA.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/04/2Public_Announcement_PA.pdf"
      },
      {
        "label": "1.DraftLetterOfOfferDLOF.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/04/1.DraftLetterOfOfferDLOF.pdf"
      },
      {
        "label": "Ceinsys-Tech-Limited-Draft-Letter-of-Offer.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Ceinsys-Tech-Limited-Draft-Letter-of-Offer.pdf"
      },
      {
        "label": "Ceinsys-Tech-Limited-Letter-of-Offer.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Ceinsys-Tech-Limited-Letter-of-Offer.pdf"
      }
    ]
  },
  "public-issue": {
    "slug": "public-issue",
    "title": "Public Issue",
    "sourceUrl": "https://galacticocorp.com/demo/public-issue/",
    "blocks": [
      {
        "tag": "h2",
        "text": "Public Issue"
      },
      {
        "tag": "h2",
        "text": "Take Over or Open Offers"
      },
      {
        "tag": "h3",
        "text": "Adon Agro Commodities Limited - Red Herring Prospectus"
      },
      {
        "tag": "h3",
        "text": "Satyasai Pressure Vessels Limited - DRHP"
      },
      {
        "tag": "h3",
        "text": "Atal Realtech Limited - Prospectus"
      },
      {
        "tag": "h3",
        "text": "Prachay Capital Limited - Draft Prospectus"
      },
      {
        "tag": "h3",
        "text": "Shreenath Paper Products Limited - Abridged Prospectus"
      },
      {
        "tag": "h3",
        "text": "Shreenath Paper Products Limited - Prospectus"
      },
      {
        "tag": "h3",
        "text": "Logix Built Solutions Limited - IPO - Draft Prospectus"
      },
      {
        "tag": "h3",
        "text": "Neptune Logitek Limited - Abridged Prospectus.pdf"
      },
      {
        "tag": "h3",
        "text": "RCRS Innovations Limited - DRHP"
      },
      {
        "tag": "h3",
        "text": "Draft Abridged Prospectus - Adon Agro Commodities Limited"
      },
      {
        "tag": "h3",
        "text": "Revised AACL_Addendum-to-DRHP"
      },
      {
        "tag": "h3",
        "text": "Jaikumar Constrcutions Limited - DRHP"
      },
      {
        "tag": "h3",
        "text": "Atal Realtech Limited - DRHP"
      },
      {
        "tag": "h3",
        "text": "Prachay Capital Limited - Prospectus."
      },
      {
        "tag": "h3",
        "text": "Shreenath Paper Products Limited - General Information Document"
      },
      {
        "tag": "h3",
        "text": "Neptune Logitek Limited - IPO - Draft Prospectus"
      },
      {
        "tag": "h3",
        "text": "Neptune Logitek Limited - Prospectus"
      },
      {
        "tag": "h3",
        "text": "Neptune Logitek Limited - General Information Document.pdf"
      },
      {
        "tag": "h3",
        "text": "Neptune Logitek Limited - Corrigendum"
      },
      {
        "tag": "h3",
        "text": "DRHP - Adon Agro Commodities Limited"
      },
      {
        "tag": "h3",
        "text": "Neptune Logitek Limited – BOA Advertisement"
      },
      {
        "tag": "h3",
        "text": "Adon Agro Commodities Limited - Prospectus"
      }
    ],
    "docs": [
      {
        "label": "Adon-Agro-Commodities-Limited-Red-Herring-Prospectus.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Adon-Agro-Commodities-Limited-Red-Herring-Prospectus.pdf"
      },
      {
        "label": "Satyasai-Pressure-Vessels-Limited-DRHP.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2020/08/Satyasai-Pressure-Vessels-Limited-DRHP.pdf"
      },
      {
        "label": "Atal-Realtech-Limited-Prospectus.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2021/01/Atal-Realtech-Limited-Prospectus.pdf"
      },
      {
        "label": "ShreenathPaperProductsLimited-AbridgedProspectus.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/04/ShreenathPaperProductsLimited-AbridgedProspectus.pdf"
      },
      {
        "label": "Draft-Abridged-Prospectus.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Draft-Abridged-Prospectus.pdf"
      },
      {
        "label": "3.-Revised-AACL_Addendum-to-DRHP.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/3.-Revised-AACL_Addendum-to-DRHP.pdf"
      },
      {
        "label": "Jaikumar-Constrcutions-Limited-DRHP.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2020/08/Jaikumar-Constrcutions-Limited-DRHP.pdf"
      },
      {
        "label": "Atal-Realtech-Limited-Draft-Prospectus.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2021/01/Atal-Realtech-Limited-Draft-Prospectus.pdf"
      },
      {
        "label": "ShreenathPaperProductsLimited-GeneralInformationDocument.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/04/ShreenathPaperProductsLimited-GeneralInformationDocument.pdf"
      },
      {
        "label": "NeptuneLogitekLimited-DraftProspectus.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/04/NeptuneLogitekLimited-DraftProspectus.pdf"
      },
      {
        "label": "Neptune-Logitek-Limited-Prospectus.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Neptune-Logitek-Limited-Prospectus.pdf"
      },
      {
        "label": "DRHP_Adon_Agro_Commodities_Limited-1.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/DRHP_Adon_Agro_Commodities_Limited-1.pdf"
      },
      {
        "label": "Adon_Agro_Commodities_Limited_Prospectus.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/07/Adon_Agro_Commodities_Limited_Prospectus.pdf"
      }
    ]
  },
  "regulatory-updates": {
    "slug": "regulatory-updates",
    "title": "Regulatory Updates",
    "sourceUrl": "https://galacticocorp.com/demo/regulatory-updates/",
    "blocks": [],
    "docs": []
  },
  "articles": {
    "slug": "articles",
    "title": "Articles",
    "sourceUrl": "https://galacticocorp.com/demo/articles/",
    "blocks": [],
    "docs": []
  },
  "presentations": {
    "slug": "presentations",
    "title": "Presentations",
    "sourceUrl": "https://galacticocorp.com/demo/presentations-2/",
    "blocks": [],
    "docs": []
  },
  "publications": {
    "slug": "publications",
    "title": "Publications",
    "sourceUrl": "https://galacticocorp.com/demo/publications/",
    "blocks": [],
    "docs": []
  },
  "webinars": {
    "slug": "webinars",
    "title": "Webinars",
    "sourceUrl": "https://galacticocorp.com/demo/webinars/",
    "blocks": [],
    "docs": []
  },
  "newsletters": {
    "slug": "newsletters",
    "title": "Newsletters",
    "sourceUrl": "https://galacticocorp.com/demo/newsletters/",
    "blocks": [],
    "docs": []
  },
  "code-and-policies": {
    "slug": "code-and-policies",
    "title": "Code and Policies",
    "sourceUrl": "https://galacticocorp.com/demo/code-and-policies/",
    "blocks": [
      {
        "tag": "li",
        "text": "Code and Policies"
      },
      {
        "tag": "li",
        "text": "Corporate Governance"
      },
      {
        "tag": "li",
        "text": "Investor Relations"
      },
      {
        "tag": "li",
        "text": "Annual Reports"
      },
      {
        "tag": "li",
        "text": "Shareholding Pattern"
      },
      {
        "tag": "li",
        "text": "Prospectus"
      },
      {
        "tag": "h1",
        "text": "Codes"
      },
      {
        "tag": "h3",
        "text": "Code of Conduct for BOD & Senior Management"
      },
      {
        "tag": "h3",
        "text": "Code of Conduct for Independent Director (ID)"
      },
      {
        "tag": "h3",
        "text": "Code of Conduct and Fair Disclosure of UPSI"
      },
      {
        "tag": "h3",
        "text": "Code of Conduct for Prevention of Insider Trading by intermediaries"
      },
      {
        "tag": "h3",
        "text": "Code of Conduct for Prevention of Insider Trading"
      },
      {
        "tag": "h1",
        "text": "Policy"
      },
      {
        "tag": "h3",
        "text": "Terms and Conditions of ID Appointment"
      },
      {
        "tag": "h3",
        "text": "Familiarization Program for Independent Director"
      },
      {
        "tag": "h3",
        "text": "Archival Policy"
      },
      {
        "tag": "h3",
        "text": "Board Diversity Policy"
      },
      {
        "tag": "h3",
        "text": "Board Evaluation Policy"
      },
      {
        "tag": "h3",
        "text": "Materiality Determination Policy"
      },
      {
        "tag": "h3",
        "text": "Materiality Policy on Outstanding Litigation & Dues to Creditors"
      },
      {
        "tag": "h3",
        "text": "Nomination Remuneration Committee Policy"
      },
      {
        "tag": "h3",
        "text": "Policy on Determination of Material Subsidiary"
      },
      {
        "tag": "h3",
        "text": "Preservation of Documents"
      },
      {
        "tag": "h3",
        "text": "Related Party Transaction Policy"
      },
      {
        "tag": "h3",
        "text": "Risk Management Policy"
      },
      {
        "tag": "h3",
        "text": "Whistle Blower Policy"
      },
      {
        "tag": "h3",
        "text": "Criteria of making payment to Non-Executive Directors"
      },
      {
        "tag": "h1",
        "text": "Investor Charter"
      },
      {
        "tag": "h3",
        "text": "Investor Charter- Buysback"
      },
      {
        "tag": "h3",
        "text": "Investor Charter- Delisting"
      },
      {
        "tag": "h3",
        "text": "Investor Charter- IPO,FPO"
      },
      {
        "tag": "h3",
        "text": "Investor Charter- SAST"
      },
      {
        "tag": "h3",
        "text": "Investor Charter- SME"
      },
      {
        "tag": "h3",
        "text": "Investor Charter-Preferential Issue"
      },
      {
        "tag": "h3",
        "text": "Investor Charter-QIP"
      },
      {
        "tag": "h3",
        "text": "Investor Charter-Rights"
      },
      {
        "tag": "h3",
        "text": "Public Offer of units of REITs"
      },
      {
        "tag": "h3",
        "text": "Public Offer of units of InvITs"
      },
      {
        "tag": "h3",
        "text": "Private Placement of units by InvITs"
      },
      {
        "tag": "h3",
        "text": "Public Issue of Debt Securities"
      },
      {
        "tag": "h3",
        "text": "Public Issue of Non-Convertible Redeemable Preference Shares"
      },
      {
        "tag": "h3",
        "text": "Private Placement of Non-Convertible Securities"
      },
      {
        "tag": "h3",
        "text": "Private Placement of Municipal Debt Securities"
      }
    ],
    "docs": [
      {
        "label": "Code-of-Conduct-for-BOD-Senior-Management.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2020/08/Code-of-Conduct-for-BOD-Senior-Management.pdf"
      },
      {
        "label": "Code-of-Conduct-for-Independent-Director-ID.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2020/08/Code-of-Conduct-for-Independent-Director-ID.pdf"
      },
      {
        "label": "e.-Code-of-Conduct-and-Fair-Disclosure-of-UPSI.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/e.-Code-of-Conduct-and-Fair-Disclosure-of-UPSI.pdf"
      },
      {
        "label": "Archival-Policy.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2020/08/Archival-Policy.pdf"
      },
      {
        "label": "Terms-and-Conditions-of-ID-Appointment.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2020/08/Terms-and-Conditions-of-ID-Appointment.pdf"
      },
      {
        "label": "d.-Familiarization-programmes-for-independent-directors.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/d.-Familiarization-programmes-for-independent-directors.pdf"
      },
      {
        "label": "Board-Diversity-Policy.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2020/08/Board-Diversity-Policy.pdf"
      },
      {
        "label": "Board-Evaluation-Policy.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2020/08/Board-Evaluation-Policy.pdf"
      },
      {
        "label": "c.-Materiality-Determination-Policy.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/c.-Materiality-Determination-Policy.pdf"
      },
      {
        "label": "Materiality-Policy-on-Outstanding-Litigation-Dues-to-Creditors.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2020/08/Materiality-Policy-on-Outstanding-Litigation-Dues-to-Creditors.pdf"
      },
      {
        "label": "Nomination-Remuneration-Committee-Policy.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2020/08/Nomination-Remuneration-Committee-Policy.pdf"
      },
      {
        "label": "Policy-on-Determination-of-Material-Subsidiary.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2020/08/Policy-on-Determination-of-Material-Subsidiary.pdf"
      },
      {
        "label": "Preservation-of-Documents.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2020/08/Preservation-of-Documents.pdf"
      },
      {
        "label": "b.-Related-Party-Transaction-Policy.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/b.-Related-Party-Transaction-Policy.pdf"
      },
      {
        "label": "Risk-Management-Policy.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2020/08/Risk-Management-Policy.pdf"
      },
      {
        "label": "a.-Whistle-Blower-Policy-and-Vigil-Mechanism-Policy.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/a.-Whistle-Blower-Policy-and-Vigil-Mechanism-Policy.pdf"
      },
      {
        "label": "3.-Criteria-of-making-payment-to-Non-Executive-Directors.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/3.-Criteria-of-making-payment-to-Non-Executive-Directors.pdf"
      },
      {
        "label": "Investor-Charter-Buysback.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/01/Investor-Charter-Buysback.pdf"
      },
      {
        "label": "Investor-Charter-Delisting.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/01/Investor-Charter-Delisting.pdf"
      },
      {
        "label": "Investor-Charter-IPOFPO.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/01/Investor-Charter-IPOFPO.pdf"
      },
      {
        "label": "Investor-Charter-SAST.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/01/Investor-Charter-SAST.pdf"
      },
      {
        "label": "Investor-Charter-SME.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/01/Investor-Charter-SME.pdf"
      },
      {
        "label": "Investor-CHarter-Preferential-Issue.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/01/Investor-CHarter-Preferential-Issue.pdf"
      },
      {
        "label": "Investor-Charter-QIP.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/01/Investor-Charter-QIP.pdf"
      },
      {
        "label": "Investor-CHarter-Rights.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/01/Investor-CHarter-Rights.pdf"
      },
      {
        "label": "9.-Investor-Charter-Public-Offer-of-units-of-REITs.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/9.-Investor-Charter-Public-Offer-of-units-of-REITs.pdf"
      },
      {
        "label": "10.-Investor-Charter-Public-Offer-of-units-of-InvITs.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/10.-Investor-Charter-Public-Offer-of-units-of-InvITs.pdf"
      },
      {
        "label": "11.-Investor-Charter-Private-Placement-of-units-by-InvITs.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/11.-Investor-Charter-Private-Placement-of-units-by-InvITs.pdf"
      },
      {
        "label": "12.-Investor-Charter-Public-Issue-of-Debt-Securities.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/12.-Investor-Charter-Public-Issue-of-Debt-Securities.pdf"
      },
      {
        "label": "13.-Investor-Charter-Public-Issue-of-Non-Convertible-Redeemable-Preference-Shares.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/13.-Investor-Charter-Public-Issue-of-Non-Convertible-Redeemable-Preference-Shares.pdf"
      },
      {
        "label": "14.-Investor-Charter-Private-Placement-of-Non-Convertible-Securities.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/14.-Investor-Charter-Private-Placement-of-Non-Convertible-Securities.pdf"
      },
      {
        "label": "15.-Investor-Charter-Private-Placement-of-Municipal-Debt-Securities.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/15.-Investor-Charter-Private-Placement-of-Municipal-Debt-Securities.pdf"
      }
    ]
  },
  "corporate-governance": {
    "slug": "corporate-governance",
    "title": "Corporate Governance",
    "sourceUrl": "https://galacticocorp.com/demo/corporate-governance/",
    "blocks": [
      {
        "tag": "li",
        "text": "Code and Policies"
      },
      {
        "tag": "li",
        "text": "Corporate Governance"
      },
      {
        "tag": "li",
        "text": "Investor Relations"
      },
      {
        "tag": "li",
        "text": "Annual Reports"
      },
      {
        "tag": "li",
        "text": "Shareholding Pattern"
      },
      {
        "tag": "li",
        "text": "Prospectus"
      },
      {
        "tag": "h1",
        "text": "Corporate Governance 2026-27"
      },
      {
        "tag": "h2",
        "text": "Board_Meeting_Adjournment Intimation_Galactico"
      },
      {
        "tag": "h2",
        "text": "Board_Meeting_Intimation_Galactico"
      },
      {
        "tag": "h1",
        "text": "Reconciliation 2026-27"
      },
      {
        "tag": "h2",
        "text": "Reconciliation of Share Capital Audit Final"
      },
      {
        "tag": "h1",
        "text": "Corporate Governance Report"
      },
      {
        "tag": "h2",
        "text": "Governance_Galactico_Sep2025"
      },
      {
        "tag": "h2",
        "text": "GCSL_Integrated Governance_31032026"
      },
      {
        "tag": "h2",
        "text": "Integrated Governance_30062025"
      },
      {
        "tag": "h2",
        "text": "GCSL_Integrated Governance_30092025"
      },
      {
        "tag": "h2",
        "text": "GCSL_Integrated Governance_31122025"
      },
      {
        "tag": "h1",
        "text": "Reconciliation"
      },
      {
        "tag": "h2",
        "text": "GCSL RECO_30062025"
      },
      {
        "tag": "h2",
        "text": "GCSL RECO_30092025"
      },
      {
        "tag": "h2",
        "text": "GCSL RECO_31122025"
      },
      {
        "tag": "h2",
        "text": "CSL RECO_31032026"
      },
      {
        "tag": "h1",
        "text": "DP Certificate"
      },
      {
        "tag": "h2",
        "text": "Regulation 74 (5)_30092025"
      },
      {
        "tag": "h2",
        "text": "DP Certificate 31122025"
      },
      {
        "tag": "h2",
        "text": "DP Certificate - 31032026"
      },
      {
        "tag": "h1",
        "text": "Board Meeting Intimation"
      },
      {
        "tag": "h2",
        "text": "GCSL_BM Intimation _12032026"
      },
      {
        "tag": "h2",
        "text": "Board Meeting Intimation_13032026"
      },
      {
        "tag": "h2",
        "text": "Intimation of Adjournment of Board Meeting"
      },
      {
        "tag": "h2",
        "text": "GCSL_BM Intimation _18022026"
      },
      {
        "tag": "h2",
        "text": "GCSL_BM Intimation _01032026"
      },
      {
        "tag": "h2",
        "text": "GCSL_BM Adjournment_28052026"
      },
      {
        "tag": "h2",
        "text": "GCSL_BM Intimation_22052026"
      },
      {
        "tag": "h2",
        "text": "BM Intimation for FS_07082025"
      },
      {
        "tag": "h2",
        "text": "GCSL_BM Intimation update _11082025"
      },
      {
        "tag": "h2",
        "text": "BM Intimation Adjournment _14082025"
      },
      {
        "tag": "h2",
        "text": "GCSL_BM Intimation_08112025"
      },
      {
        "tag": "h2",
        "text": "GCSL_BM Intimation_09022026"
      },
      {
        "tag": "h2",
        "text": "GCSL_BM Intimation _05032026"
      },
      {
        "tag": "h2",
        "text": "Galactico_Montoring Agency Report"
      },
      {
        "tag": "h2",
        "text": "GCSL_BM Intimation _09122025"
      },
      {
        "tag": "h2",
        "text": "GCSL_BM Intimation _12122025"
      },
      {
        "tag": "h1",
        "text": "Board Meeting Outcome"
      },
      {
        "tag": "h2",
        "text": "Outcome of BM 15.03.2026"
      },
      {
        "tag": "h2",
        "text": "Outcome of Board 06032026"
      },
      {
        "tag": "h2",
        "text": "Board Meeting Outcome_25022026"
      },
      {
        "tag": "h2",
        "text": "Board Meeting Outcome_29052026"
      },
      {
        "tag": "h2",
        "text": "Outcome Board Meeting_30062025"
      },
      {
        "tag": "h2",
        "text": "Board Meeting Outcome_14112025"
      },
      {
        "tag": "h2",
        "text": "Board Meeting Outcome_13022026"
      },
      {
        "tag": "h2",
        "text": "Board Meeting Outcome_06032026"
      },
      {
        "tag": "h2",
        "text": "Board Meeting Outcome_16122025"
      },
      {
        "tag": "h1",
        "text": "Other Announcement"
      },
      {
        "tag": "h2",
        "text": "Newspaper Advertisement_Gcsl30052026_"
      },
      {
        "tag": "h2",
        "text": "Trading Window_30092025_GCSL"
      },
      {
        "tag": "h2",
        "text": "Newspaper publications_30062025"
      },
      {
        "tag": "h2",
        "text": "Closure of Trading Window_30092025"
      },
      {
        "tag": "h2",
        "text": "Newspaper Advertisement_16112025"
      },
      {
        "tag": "h2",
        "text": "Closure of Trading Window_31122025"
      },
      {
        "tag": "h2",
        "text": "Newspaper Advertisement_14022026"
      },
      {
        "tag": "h2",
        "text": "Closure of Trading Window_31032026"
      },
      {
        "tag": "h2",
        "text": "Newspaper Advertisement_30052026"
      },
      {
        "tag": "h2",
        "text": "Reg 30 - investment-signed"
      },
      {
        "tag": "h2",
        "text": "Newspaper-Postal Ballot_17032026"
      },
      {
        "tag": "h2",
        "text": "Scrutinizer Report_18042026"
      },
      {
        "tag": "h2",
        "text": "Scrutinizer Report_GCSL"
      },
      {
        "tag": "h2",
        "text": "ASCR_Gcsl_2025-26"
      },
      {
        "tag": "h2",
        "text": "GCSL_BMOutcome_27042024"
      },
      {
        "tag": "h2",
        "text": "GCSL-Outcome-08052024_Signed_Final"
      },
      {
        "tag": "h2",
        "text": "Update on Board Meeting_GCSL"
      },
      {
        "tag": "h2",
        "text": "Intimation of adjourned board meeting.Galactico"
      },
      {
        "tag": "h2",
        "text": "GCSL_Outcome-Financials"
      },
      {
        "tag": "h2",
        "text": "Intimation of Board Meeting"
      },
      {
        "tag": "h2",
        "text": "Outcome of Board Meeting_31122025_GCSL"
      },
      {
        "tag": "h2",
        "text": "Board Meeting Intimation_Rescheduled"
      },
      {
        "tag": "h2",
        "text": "Outcome of Board Meeting"
      },
      {
        "tag": "h2",
        "text": "GCSL_Reg75DP_Final_June 30"
      },
      {
        "tag": "h2",
        "text": "Reg 74(5)_31122025_GCSL"
      },
      {
        "tag": "h2",
        "text": "Reg74_5_Galactico_31032026"
      },
      {
        "tag": "h2",
        "text": "GCSL_RECO_Final June 24"
      },
      {
        "tag": "h2",
        "text": "RECO_GCSL_10072025"
      },
      {
        "tag": "h2",
        "text": "Reconciliation_30092025"
      },
      {
        "tag": "h2",
        "text": "Reconciliation_Gcsl_31032026"
      },
      {
        "tag": "h2",
        "text": "Reconciliation of Share Capital_GCSL_31122025"
      },
      {
        "tag": "h2",
        "text": "GCSL_Newspaper_Advt_Reg_30_Signed27042024"
      },
      {
        "tag": "h2",
        "text": "Announcement for IFPL Under Reg 30_GCSL_Signed"
      },
      {
        "tag": "h2",
        "text": "BM Announcement IFPL_ODI TR"
      },
      {
        "tag": "h2",
        "text": "SDD Certificate_June 30"
      },
      {
        "tag": "h2",
        "text": "RCRS Innovations Limited - DRHP"
      },
      {
        "tag": "h2",
        "text": "Window_GCSL"
      },
      {
        "tag": "h2",
        "text": "Intimation of BM"
      },
      {
        "tag": "h2",
        "text": "Postal Ballot Notice_Galactico"
      },
      {
        "tag": "h2",
        "text": "Newspaper_Postal Ballot"
      },
      {
        "tag": "h2",
        "text": "Closure of Trading Window_30062025_GCSL"
      },
      {
        "tag": "h2",
        "text": "Closure of Trading Window_GCSL"
      },
      {
        "tag": "h2",
        "text": "Newspaper Advertisement"
      },
      {
        "tag": "h2",
        "text": "Newspaper Advertisement_31122025"
      },
      {
        "tag": "h2",
        "text": "LetterClosure of Trading Window_31032026 (1"
      },
      {
        "tag": "h1",
        "text": "Investor complaints under Regulation 13(3)"
      },
      {
        "tag": "h2",
        "text": "RTA IGR Letter 30.06.2024"
      },
      {
        "tag": "h2",
        "text": "GCSL_CGR_June 30, 2024"
      },
      {
        "tag": "h2",
        "text": "Integrated Goverance Q3 pdf"
      },
      {
        "tag": "h2",
        "text": "Integrated Governnace"
      },
      {
        "tag": "h2",
        "text": "GCSL-BM-intimation_14042023"
      },
      {
        "tag": "h2",
        "text": "GCSL-BM-intimation_26062023"
      },
      {
        "tag": "h2",
        "text": "GCSL-BM-intimation_15072023"
      },
      {
        "tag": "h2",
        "text": "GCSL-BM-intimation_21.12.2023"
      },
      {
        "tag": "h2",
        "text": "GCSL-BM-intimation_19012024"
      },
      {
        "tag": "h2",
        "text": "GCSL-BM-intimation_26042024"
      },
      {
        "tag": "h2",
        "text": "GCSL BM Outcome 14042023"
      },
      {
        "tag": "h2",
        "text": "GCSL BM Outcome 29062023"
      },
      {
        "tag": "h2",
        "text": "GCSL BM Outcome 02092023"
      },
      {
        "tag": "h2",
        "text": "GCSL BM outcome FR 22072023"
      },
      {
        "tag": "h2",
        "text": "GCSL Outcome 30092023"
      },
      {
        "tag": "h2",
        "text": "GCSL outcome of BM 25102023 merged"
      },
      {
        "tag": "h2",
        "text": "Revised GCSL-Outcome-25.10.2023 Merged"
      },
      {
        "tag": "h2",
        "text": "GCSL BM Outcome 21122023"
      },
      {
        "tag": "h2",
        "text": "GCSL BM outcome 19012024 merged"
      },
      {
        "tag": "h2",
        "text": "GCSL_BM_Outcome 19032024"
      },
      {
        "tag": "h2",
        "text": "GCSL BM Outcome 02042024"
      },
      {
        "tag": "h1",
        "text": "AGM Details"
      },
      {
        "tag": "h2",
        "text": "GCSL Scrutinizers Report and voting results 2023"
      },
      {
        "tag": "h2",
        "text": "GCSL_Proceedings AGM 2023"
      },
      {
        "tag": "h2",
        "text": "GCSL Newspaper advt Reg 30 merged"
      },
      {
        "tag": "h1",
        "text": "EGM Details"
      },
      {
        "tag": "h2",
        "text": "EGM Notice 2023"
      },
      {
        "tag": "h2",
        "text": "GCSL Proceedings EGM 2023"
      },
      {
        "tag": "h2",
        "text": "GCSL Scrutinisers Report and Voting result EGM 21112023"
      },
      {
        "tag": "h2",
        "text": "Notice_EGM_2024"
      },
      {
        "tag": "h2",
        "text": "GCSL_Proceedings EGM 2024"
      },
      {
        "tag": "h2",
        "text": "GCSL_Scrutinizer_Report_EGM_2024"
      },
      {
        "tag": "h2",
        "text": "GCSL 74DP 30062023"
      },
      {
        "tag": "h2",
        "text": "GCSL Reg 74DP 30092023"
      },
      {
        "tag": "h2",
        "text": "GCSL DP74 31122023"
      },
      {
        "tag": "h2",
        "text": "GCSL_Reg_74(5)_Merged_March 2024"
      },
      {
        "tag": "h2",
        "text": "GCSL Reco 30062023"
      },
      {
        "tag": "h2",
        "text": "GCSL Reco Report 31122023"
      },
      {
        "tag": "h2",
        "text": "GCSL_Reco_31032024"
      },
      {
        "tag": "h2",
        "text": "GCSL TWC 31032023"
      },
      {
        "tag": "h2",
        "text": "GCSL TWC June 2023"
      },
      {
        "tag": "h2",
        "text": "Non applicability of 57(5)"
      },
      {
        "tag": "h2",
        "text": "SDD Certificate Q1"
      },
      {
        "tag": "h2",
        "text": "Intimation Reg 30"
      },
      {
        "tag": "h2",
        "text": "GCSL-TWC 30092023"
      },
      {
        "tag": "h2",
        "text": "GCSL newspaper Reg 30 FR 30092023"
      },
      {
        "tag": "h2",
        "text": "GCSL-TWC 31122023"
      },
      {
        "tag": "h2",
        "text": "GCSL Reg 30 LOI_IFPL"
      },
      {
        "tag": "h2",
        "text": "GCSL NP Advertisement EGM 2024 - Reg 30"
      },
      {
        "tag": "h2",
        "text": "GCSL - TWC 31032024"
      },
      {
        "tag": "h2",
        "text": "GCSL_Reg_30_CS_Resignation_01042024"
      },
      {
        "tag": "h2",
        "text": "GCSL_Reg30_01042024"
      },
      {
        "tag": "h2",
        "text": "SDD_Certificate_March 2024"
      },
      {
        "tag": "h2",
        "text": "GCSL_Compliance Certificate 7(3)_31032024_Final"
      },
      {
        "tag": "h2",
        "text": "GCSL_SAST_Reg31(4)_Declaration31032024"
      },
      {
        "tag": "h2",
        "text": "GCSL_Certificate_Reg 40(9)_31032024"
      },
      {
        "tag": "h2",
        "text": "GCSL_Authorisation Under Reg 30 (5)"
      },
      {
        "tag": "h2",
        "text": "ASCR-GCSL 2024"
      },
      {
        "tag": "h2",
        "text": "RTA IGR Letter 30062023"
      },
      {
        "tag": "h2",
        "text": "RTA IGR Letter 30092023"
      },
      {
        "tag": "h2",
        "text": "RTA IGR Letter 31122023"
      },
      {
        "tag": "h2",
        "text": "GCSL_RTA_Reg_13(3) March 2024"
      },
      {
        "tag": "h2",
        "text": "BM Intimation 08012023"
      },
      {
        "tag": "h2",
        "text": "BM Intimation 06102022"
      },
      {
        "tag": "h2",
        "text": "GCSL-BM-intimation_17062022"
      },
      {
        "tag": "h2",
        "text": "BM Intimation-18062022"
      },
      {
        "tag": "h2",
        "text": "BM Intimation 27042022"
      },
      {
        "tag": "h2",
        "text": "GCSL BM Intimation 14082022"
      },
      {
        "tag": "h2",
        "text": "BM Outcome 30072022"
      },
      {
        "tag": "h2",
        "text": "BM Outcome 05092022"
      },
      {
        "tag": "h2",
        "text": "BM outcome 06102022"
      },
      {
        "tag": "h2",
        "text": "Outcome of BM 07022023"
      },
      {
        "tag": "h2",
        "text": "BM Outcome 08012023"
      },
      {
        "tag": "h2",
        "text": "BM outcome 09092022"
      },
      {
        "tag": "h2",
        "text": "BM Outcome-17062022"
      },
      {
        "tag": "h2",
        "text": "BM Outcome-18062022"
      },
      {
        "tag": "h2",
        "text": "BM outcome for FR of 30062022"
      },
      {
        "tag": "h2",
        "text": "BM outcome for FR of 30092022"
      },
      {
        "tag": "h2",
        "text": "BM outcome for FR of 31122022"
      },
      {
        "tag": "h2",
        "text": "BM Outcome 18022023"
      },
      {
        "tag": "h2",
        "text": "AGM 2022 Proceedings"
      },
      {
        "tag": "h2",
        "text": "AGM 2022 Voting Results"
      },
      {
        "tag": "h2",
        "text": "GCSL AGM Notice 2022-23"
      },
      {
        "tag": "h2",
        "text": "Reconciliation of SCAR for 30062022"
      },
      {
        "tag": "h2",
        "text": "Reconciliation of SCAR for 30092022"
      },
      {
        "tag": "h2",
        "text": "Reconciliation of SCAR for 31122022"
      },
      {
        "tag": "h2",
        "text": "GCSL-Reco-31032023"
      },
      {
        "tag": "h2",
        "text": "Certificate 74(5) for 30062022"
      },
      {
        "tag": "h2",
        "text": "Certificate 74(5) for 30092022"
      },
      {
        "tag": "h2",
        "text": "Certificate 74(5) for 31122022"
      },
      {
        "tag": "h2",
        "text": "GCSL Certificate 74(5) 31032023"
      },
      {
        "tag": "h2",
        "text": "CS resignation 30062022"
      },
      {
        "tag": "h2",
        "text": "Announcement BTPL Acq"
      },
      {
        "tag": "h2",
        "text": "Announcement BTPL acq 11022023"
      },
      {
        "tag": "h2",
        "text": "Director Resignation_21.06.2022"
      },
      {
        "tag": "h2",
        "text": "TWC-31122022"
      },
      {
        "tag": "h2",
        "text": "TWC 30062022"
      },
      {
        "tag": "h2",
        "text": "GCSL Certificate 7(3) signed"
      },
      {
        "tag": "h2",
        "text": "GCSL 40(9) 31032023"
      },
      {
        "tag": "h2",
        "text": "GCSL ASCR 31032023"
      },
      {
        "tag": "h2",
        "text": "SDD Certificate Q4"
      },
      {
        "tag": "h2",
        "text": "RTA IGR Letter 31032023"
      },
      {
        "tag": "h2",
        "text": "RTA IGR Letter 30092022"
      },
      {
        "tag": "h2",
        "text": "RTA IGR Letter 31122022"
      },
      {
        "tag": "h2",
        "text": "RTA IGR Letter 30062022"
      },
      {
        "tag": "h2",
        "text": "BM Intimation 13052022"
      },
      {
        "tag": "h2",
        "text": "BM Intimation addendum 13052022"
      },
      {
        "tag": "h2",
        "text": "BM Intimation 09102021"
      },
      {
        "tag": "h2",
        "text": "BM Intimation 13112021"
      },
      {
        "tag": "h2",
        "text": "BM Outcome 18082021"
      },
      {
        "tag": "h2",
        "text": "BM Outcome 27102021"
      },
      {
        "tag": "h2",
        "text": "BM Outcome 13112021"
      },
      {
        "tag": "h2",
        "text": "BM Outcome 25062021"
      },
      {
        "tag": "h2",
        "text": "BM Outcome 13052022"
      },
      {
        "tag": "h2",
        "text": "BM Continuation 14052022"
      },
      {
        "tag": "h2",
        "text": "AGM 2021 Book closure"
      },
      {
        "tag": "h2",
        "text": "AGM 2021 notice"
      },
      {
        "tag": "h2",
        "text": "AGM 2021 Proceedings"
      },
      {
        "tag": "h2",
        "text": "AGM 2021 Voting results"
      },
      {
        "tag": "h2",
        "text": "Reco. of SCAR for 31032022"
      },
      {
        "tag": "h2",
        "text": "Reco. of SCAR for 31122021"
      },
      {
        "tag": "h2",
        "text": "Reco. of SCAR for 30092021"
      },
      {
        "tag": "h2",
        "text": "Reco. of SCAR for 30062021"
      },
      {
        "tag": "h2",
        "text": "Certificate 74 (5) for 30062021"
      },
      {
        "tag": "h2",
        "text": "Certificate 74 (5) for 30092021"
      },
      {
        "tag": "h2",
        "text": "Certificate 74 (5) for 31032022"
      },
      {
        "tag": "h2",
        "text": "Certificate 74 (5) for 31122021"
      },
      {
        "tag": "h2",
        "text": "Secretarial Compliance Report for 31032022"
      },
      {
        "tag": "h2",
        "text": "Certificate Reg 7(3) for 30092021"
      },
      {
        "tag": "h2",
        "text": "Certificate Reg 7(3) for 31032022"
      },
      {
        "tag": "h2",
        "text": "Certificate 40(10) for 31032022"
      },
      {
        "tag": "h2",
        "text": "BM intimation postponement 31072020"
      },
      {
        "tag": "h2",
        "text": "BM Intimation 29062020"
      },
      {
        "tag": "h2",
        "text": "BM Intimation 10112020"
      },
      {
        "tag": "h2",
        "text": "BM Outcome 26052020"
      },
      {
        "tag": "h2",
        "text": "BM Outcome 31072020"
      },
      {
        "tag": "h2",
        "text": "BM Outcome 04092020"
      },
      {
        "tag": "h2",
        "text": "BM Outcome-09122020"
      },
      {
        "tag": "h2",
        "text": "AGM 2020 Proceedings"
      },
      {
        "tag": "h2",
        "text": "AGM 2020 voting results"
      },
      {
        "tag": "h2",
        "text": "Notice of AGM 2020"
      },
      {
        "tag": "h2",
        "text": "Reco. of SCAR for 30092020"
      },
      {
        "tag": "h2",
        "text": "Reco. of SCAR for 30062020"
      },
      {
        "tag": "h2",
        "text": "Reco. of SCAR for 31032021"
      },
      {
        "tag": "h2",
        "text": "Reco. of SCAR for 31122020"
      },
      {
        "tag": "h2",
        "text": "Certificate Reg 74(5) for 30062020"
      },
      {
        "tag": "h2",
        "text": "Certificate Reg 74(5) for 30092020"
      },
      {
        "tag": "h2",
        "text": "Certificate Reg 74(5) for 31032021"
      },
      {
        "tag": "h2",
        "text": "Certificate Reg 74(5) for 31122020"
      },
      {
        "tag": "h2",
        "text": "CoVID-19 Disclosure_11072020"
      },
      {
        "tag": "h2",
        "text": "TWC-30062020"
      },
      {
        "tag": "h2",
        "text": "TWC-31032021"
      },
      {
        "tag": "h2",
        "text": "TWC 30092020"
      },
      {
        "tag": "h2",
        "text": "Disclosure 40(9) of SEBI LODR for 30092020"
      },
      {
        "tag": "h2",
        "text": "Resignation of Mr. Suyash Chhajed 09122020"
      },
      {
        "tag": "h2",
        "text": "Reg 40-10-31032021"
      },
      {
        "tag": "h2",
        "text": "RPT for 31032019"
      },
      {
        "tag": "h2",
        "text": "RPT for 30092020"
      },
      {
        "tag": "h2",
        "text": "Certificate Reg7(3)_ 30092020"
      },
      {
        "tag": "h2",
        "text": "Certificate Reg7(3)_ 31032021"
      },
      {
        "tag": "h1",
        "text": "Disclosure"
      },
      {
        "tag": "h2",
        "text": "Disclosure 40(9) of SEBI LODR for 30092019"
      },
      {
        "tag": "h2",
        "text": "Disclosure_76_of_SEBI_DP_Rfor 30092019"
      },
      {
        "tag": "h2",
        "text": "Compliance Certificate Reg 74 (5) for 31032020"
      },
      {
        "tag": "h2",
        "text": "Reco. of SCAR t for 31122019"
      },
      {
        "tag": "h2",
        "text": "Reco. of_SCAR for 31032020"
      },
      {
        "tag": "h2",
        "text": "Certificate 74(5) for 30092019"
      },
      {
        "tag": "h2",
        "text": "Certificate 74(5) for 30092020"
      },
      {
        "tag": "h2",
        "text": "TWC 31032020"
      },
      {
        "tag": "h2",
        "text": "Certificate 7 (3)_for 31032020"
      },
      {
        "tag": "h2",
        "text": "Certificate under Reg. 40(9) for 31032020"
      },
      {
        "tag": "h2",
        "text": "Certificate under 7(3) for 30092019"
      }
    ],
    "docs": [
      {
        "label": "Board_Meeting_Adjournment Intimation_Galactico",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/08/Board_Meeting_Adjournment-Intimation_Galactico.pdf"
      },
      {
        "label": "Board_Meeting_Intimation_Galactico",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/08/Board_Meeting_Intimation_Galactico.pdf"
      },
      {
        "label": "Reconciliation of Share Capital Audit Final",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/08/Reconciliation-of-Share-Capital-Audit-Final.pdf"
      },
      {
        "label": "GCSL_Integrated Governance_31032026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Integrated-Governnace-1.pdf"
      },
      {
        "label": "Integrated Governance_30062025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Integrated-Governance_30062025.pdf"
      },
      {
        "label": "GCSL_Integrated Governance_30092025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Integrated-Goverance-Q2-pdf-1.pdf"
      },
      {
        "label": "GCSL_Integrated Governance_31122025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Integrated-Goverance-Q3-pdf-1.pdf"
      },
      {
        "label": "GCSL RECO_30062025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/RECO_GCSL_10072025-1.pdf"
      },
      {
        "label": "GCSL RECO_30092025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Reconciliation_30092025-1.pdf"
      },
      {
        "label": "GCSL RECO_31122025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Reconciliation-of-Share-Capital_GCSL_31122025-1.pdf"
      },
      {
        "label": "CSL RECO_31032026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Reconciliation_Gcsl_31032026-1.pdf"
      },
      {
        "label": "Regulation 74 (5)_30092025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Regulation-74-5_30092025.pdf"
      },
      {
        "label": "DP Certificate 31122025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Reg-745_31122025_GCSL-1.pdf"
      },
      {
        "label": "DP Certificate - 31032026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Reg74_5_Galactico_31032026-1.pdf"
      },
      {
        "label": "GCSL_BM Intimation _12032026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Board-Meeting-Intimation.pdf"
      },
      {
        "label": "Board Meeting Intimation_13032026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Board-Meeting-Intimation_13032026.pdf"
      },
      {
        "label": "Intimation of Adjournment of Board Meeting",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Intimation-of-Adjournment-of-Board-Meeting.pdf"
      },
      {
        "label": "GCSL_BM Intimation _18022026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Board-Meeting-Intimation-2-1.pdf"
      },
      {
        "label": "GCSL_BM Intimation _01032026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Board-Meeting-Intimation-1.pdf"
      },
      {
        "label": "GCSL_BM Adjournment_28052026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Board-Meeting-Adjournment.pdf"
      },
      {
        "label": "GCSL_BM Intimation_22052026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Board-Meeting-Intimation-3.pdf"
      },
      {
        "label": "BM Intimation for FS_07082025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/BM-Intimation-for-FS_07082025-2.pdf"
      },
      {
        "label": "GCSL_BM Intimation update _11082025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Update-on-Board-Meeting_GCSL-2.pdf"
      },
      {
        "label": "BM Intimation Adjournment _14082025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Intimation-of-adjourned-board-meeting.Galactico-1.pdf"
      },
      {
        "label": "GCSL_BM Intimation_08112025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Board_Meeting_Intimation_Galactico-1.pdf"
      },
      {
        "label": "GCSL_BM Intimation_09022026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Intimation-of-Board-Meeting-1.pdf"
      },
      {
        "label": "GCSL_BM Intimation _05032026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Intimation-of-Adjournment-of-Board-Meeting-1.pdf"
      },
      {
        "label": "Galactico_Montoring Agency Report",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Galactico_Montoring-Agency-Report.pdf"
      },
      {
        "label": "GCSL_BM Intimation _01032026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Board-Meeting-Intimation-4.pdf"
      },
      {
        "label": "GCSL_BM Intimation _05032026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Intimation-of-Adjournment-of-Board-Meeting-2.pdf"
      },
      {
        "label": "GCSL_BM Intimation _09122025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Intimation-of-BM-1.pdf"
      },
      {
        "label": "GCSL_BM Intimation _12122025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Board-Meeting-Intimation_Rescheduled-1.pdf"
      },
      {
        "label": "Outcome of BM 15.03.2026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Outcome-of-BM-15.03.2026.pdf"
      },
      {
        "label": "Outcome of Board 06032026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Outcome-of-Board-06032026.pdf"
      },
      {
        "label": "Board Meeting Outcome_25022026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Board-Meeting-Outcome_25022026.pdf"
      },
      {
        "label": "Board Meeting Outcome_29052026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Board-Meeting-Outcome.pdf"
      },
      {
        "label": "Outcome Board Meeting_30062025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Outcome-of-Board-Meeting_30062025.pdf"
      },
      {
        "label": "Board Meeting Outcome_14112025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/GCSL_Outcome-Financials-1.pdf"
      },
      {
        "label": "Board Meeting Outcome_13022026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Outcome-of-Board-Meeting_31122025_GCSL-1.pdf"
      },
      {
        "label": "Board Meeting Outcome_06032026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Outcome-of-Board-06032026-1.pdf"
      },
      {
        "label": "Board Meeting Outcome_16122025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Outcome-of-Board-Meeting-1.pdf"
      },
      {
        "label": "Newspaper Advertisement_Gcsl30052026_",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Newspaper-Advertisement_Gcsl30052026_.pdf"
      },
      {
        "label": "Trading Window_30092025_GCSL",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Letter_Closure-of-Trading-Window_30092025_GCSL.pdf"
      },
      {
        "label": "Newspaper publications_30062025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Newspaper-publications_30062025.pdf"
      },
      {
        "label": "Closure of Trading Window_30092025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Letter_Closure-of-Trading-Window_30092025_GCSL-1.pdf"
      },
      {
        "label": "Newspaper Advertisement_16112025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Newspaper-Advertisement-1.pdf"
      },
      {
        "label": "Closure of Trading Window_31122025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Closure-of-Trading-Window_GCSL-1-1.pdf"
      },
      {
        "label": "Newspaper Advertisement_14022026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Newspaper-Advertisement_31122025-1.pdf"
      },
      {
        "label": "Closure of Trading Window_31032026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Letter_Closure-of-Trading-Window_31032026-1-1.pdf"
      },
      {
        "label": "Newspaper Advertisement_30052026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Newspaper-Advertisement_Gcsl30052026_-2.pdf"
      },
      {
        "label": "Reg 30 - investment-signed",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Reg-30-investment-signed.pdf"
      },
      {
        "label": "Reg 30 - investment-signed",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Postal-Ballot_16032026.pdf"
      },
      {
        "label": "Newspaper-Postal Ballot_17032026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Newspaper-Postal-Ballot_17032026.pdf"
      },
      {
        "label": "Scrutinizer Report_18042026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Scrutinizer-Report_GCSL.pdf"
      },
      {
        "label": "Scrutinizer Report_GCSL",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Scrutinizer-Report_GCSL-1.pdf"
      },
      {
        "label": "ASCR_Gcsl_2025-26",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/ASCR_Gcsl_2025-26.pdf"
      },
      {
        "label": "GCSL_BMOutcome_27042024",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/05/GCSL_BMOutcome_27042024.pdf"
      },
      {
        "label": "GCSL-Outcome-08052024_Signed_Final",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/07/GCSL-Outcome-08052024_Signed_Final.pdf"
      },
      {
        "label": "BM Intimation for FS_07082025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/BM-Intimation-for-FS_07082025.pdf"
      },
      {
        "label": "Intimation of adjourned board meeting.Galactico",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Intimation-of-adjourned-board-meeting.Galactico.pdf"
      },
      {
        "label": "Board_Meeting_Intimation_Galactico",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Board_Meeting_Intimation_Galactico.pdf"
      },
      {
        "label": "GCSL_Outcome-Financials",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/GCSL_Outcome-Financials.pdf"
      },
      {
        "label": "Intimation of Board Meeting",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Intimation-of-Board-Meeting.pdf"
      },
      {
        "label": "Outcome of Board Meeting_31122025_GCSL",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Outcome-of-Board-Meeting_31122025_GCSL.pdf"
      },
      {
        "label": "Board Meeting Intimation_Rescheduled",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Board-Meeting-Intimation_Rescheduled.pdf"
      },
      {
        "label": "Outcome of Board Meeting",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Outcome-of-Board-Meeting.pdf"
      },
      {
        "label": "GCSL_Reg75DP_Final_June 30",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/07/GCSL_Reg75DP_Final_June-30.pdf"
      },
      {
        "label": "Reg 74(5)_31122025_GCSL",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Reg-745_31122025_GCSL.pdf"
      },
      {
        "label": "Reg74_5_Galactico_31032026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Reg74_5_Galactico_31032026.pdf"
      },
      {
        "label": "GCSL_RECO_Final June 24",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/07/GCSL_RECO_Final-June-24.pdf"
      },
      {
        "label": "RECO_GCSL_10072025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/RECO_GCSL_10072025.pdf"
      },
      {
        "label": "Reconciliation_30092025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Reconciliation_30092025.pdf"
      },
      {
        "label": "Reconciliation_Gcsl_31032026",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Reconciliation_Gcsl_31032026.pdf"
      },
      {
        "label": "Reconciliation of Share Capital_GCSL_31122025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Reconciliation-of-Share-Capital_GCSL_31122025.pdf"
      },
      {
        "label": "GCSL_Newspaper_Advt_Reg_30_Signed27042024",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/05/GCSL_Newspaper_Advt_Reg_30_Signed27042024.pdf"
      },
      {
        "label": "Announcement for IFPL Under Reg 30_GCSL_Signed",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/06/Announcement-for-IFPL-Under-Reg-30_GCSL_Signed.pdf"
      },
      {
        "label": "BM Announcement IFPL_ODI TR",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/07/BM-Announcement-IFPL_ODI-TR.pdf"
      },
      {
        "label": "SDD Certificate_June 30",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/07/SDD-Certificate_June-30.pdf"
      },
      {
        "label": "RCRS Innovations Limited - DRHP",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/RCRS-Innovations-Limited-DRHP.pdf"
      },
      {
        "label": "Window_GCSL",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Closure-of-Trading-Window_GCSL.pdf"
      },
      {
        "label": "Intimation of BM",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Intimation-of-BM.pdf"
      },
      {
        "label": "Postal Ballot Notice_Galactico",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Postal-Ballot-Notice_Galactico.pdf"
      },
      {
        "label": "Closure of Trading Window_30062025_GCSL",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Letter_Closure-of-Trading-Window_30062025_GCSL.pdf"
      },
      {
        "label": "Closure of Trading Window_GCSL",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Closure-of-Trading-Window_GCSL-1.pdf"
      },
      {
        "label": "Newspaper Advertisement",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Newspaper-Advertisement.pdf"
      },
      {
        "label": "Newspaper Advertisement_31122025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Newspaper-Advertisement_31122025.pdf"
      },
      {
        "label": "LetterClosure of Trading Window_31032026 (1",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Letter_Closure-of-Trading-Window_31032026-1.pdf"
      },
      {
        "label": "RTA IGR Letter 30.06.2024",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/07/RTA-IGR-Letter-30.06.2024.pdf"
      },
      {
        "label": "GCSL_CGR_June 30, 2024",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/07/GCSL_CGR_June-30-2024.pdf"
      },
      {
        "label": "Integrated Goverance Q3 pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Integrated-Goverance-Q3-pdf.pdf"
      },
      {
        "label": "Integrated Governance_30062025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Integrated-Goverance-Q2-pdf.pdf"
      },
      {
        "label": "Integrated Governnace",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Integrated-Governnace.pdf"
      },
      {
        "label": "GCSL-BM-intimation_14042023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/GCSL-BM-intimation_14042023.pdf"
      },
      {
        "label": "GCSL-BM-intimation_26062023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/GCSL-BM-intimation_26062023.pdf"
      },
      {
        "label": "GCSL-BM-intimation_15072023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/GCSL-BM-intimation_15072023.pdf"
      },
      {
        "label": "GCSL-BM-intimation_21.12.2023",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/02/GCSL-BM-intimation_21.12.2023.pdf"
      },
      {
        "label": "GCSL-BM-intimation_19012024",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/02/GCSL-BM-intimation_19012024.pdf"
      },
      {
        "label": "GCSL-BM-intimation_26042024",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/04/GCSL-BM-intimation_26042024.pdf"
      },
      {
        "label": "GCSL BM Outcome 14042023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/GCSL-BM-Outcome-14042023.pdf"
      },
      {
        "label": "GCSL BM Outcome 29062023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/GCSL-BMOutcome-29062023.pdf"
      },
      {
        "label": "GCSL BM Outcome 02092023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/GCSL-Outcome-02092023.pdf"
      },
      {
        "label": "GCSL BM outcome FR 22072023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/GCSL-BM-outcome-FR-30062023.pdf"
      },
      {
        "label": "GCSL Outcome 30092023",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/01/GCSL-Outcome-30092023.pdf"
      },
      {
        "label": "GCSL outcome of BM 25102023 merged",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/01/GCSL-outcome-of-BM-25102023-merged.pdf"
      },
      {
        "label": "Revised GCSL-Outcome-25.10.2023 Merged",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/01/revised-GCSL-Outcome-25.10.2023-merged.pdf"
      },
      {
        "label": "GCSL BM Outcome 21122023",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/02/GCSL-BM-Outcome-21122023.pdf"
      },
      {
        "label": "GCSL BM outcome 19012024 merged",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/02/GCSL-BM-outcome-19012024-merged.pdf"
      },
      {
        "label": "GCSL_BM_Outcome 19032024",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/03/GCSL_BM_Outcome-19032024.pdf"
      },
      {
        "label": "GCSL BM Outcome 02042024",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/04/GCSL-BM-Outcome-02042024.pdf"
      },
      {
        "label": "GCSL Scrutinizers Report and voting results 2023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/GCSL-Scrutinizers-Report-and-voting-results-2023.pdf"
      },
      {
        "label": "GCSL_Proceedings AGM 2023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/GCSL_Proceedings-AGM-2023.pdf"
      },
      {
        "label": "GCSL Newspaper advt Reg 30 merged",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/GCSL-Newspaper-advt-Reg-30-merged.pdf"
      },
      {
        "label": "EGM Notice 2023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/12/EGM-notice-2023.pdf"
      },
      {
        "label": "GCSL Proceedings EGM 2023",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/01/GCSL_Proceedings-EGM-2023.pdf"
      },
      {
        "label": "GCSL Scrutinisers Report and Voting result EGM 21112023",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/01/GCSL-Scrutinisers-Report-and-Voting-result-EGM-21112023.pdf"
      },
      {
        "label": "Notice_EGM_2024",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/03/Notice_EGM_2024.pdf"
      },
      {
        "label": "GCSL_Proceedings EGM 2024",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/04/GCSL_Proceedings-EGM-2024.pdf"
      },
      {
        "label": "GCSL_Scrutinizer_Report_EGM_2024",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/04/GCSL_Scrutinizer_Report_EGM_2024.pdf"
      },
      {
        "label": "GCSL 74DP 30062023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/2.-GCSL-74DP-30062023.pdf"
      },
      {
        "label": "GCSL Reg 74DP 30092023",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/02/GCSL-Reg-74DP-30092023.pdf"
      },
      {
        "label": "GCSL DP74 31122023",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/02/GCSL-DP74-31122023.pdf"
      },
      {
        "label": "GCSL_Reg_74(5)_Merged_March 2024",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/04/GCSL_Reg_745_Merged_March-2024.pdf"
      },
      {
        "label": "GCSL Reco 30062023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/3.-GCSL-Reco-30062023.pdf"
      },
      {
        "label": "GCSL Reco Report 31122023",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/02/GCSL-Reco-Report-31122023.pdf"
      },
      {
        "label": "GCSL_Reco_31032024",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/04/GCSL_Reco_31032024.pdf"
      },
      {
        "label": "GCSL TWC 31032023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/GCSL-TWC-31032023.pdf"
      },
      {
        "label": "GCSL TWC June 2023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/GCSL-TWC-June-2023.pdf"
      },
      {
        "label": "Non applicability of 57(5)",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/1.-Non-applicability-of-575.pdf"
      },
      {
        "label": "SDD Certificate Q1",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/4.-SDD-Certificate-Q1.pdf"
      },
      {
        "label": "Intimation Reg 30",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/5.-Intimation-Reg-30.pdf"
      },
      {
        "label": "GCSL-TWC 30092023",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/01/GCSL-TWC-30092023.pdf"
      },
      {
        "label": "GCSL newspaper Reg 30 FR 30092023",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/01/GCSL-newspaper-Reg-30-FR-30092023.pdf"
      },
      {
        "label": "GCSL-TWC 31122023",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/02/GCSL-TWC-31122023.pdf"
      },
      {
        "label": "GCSL Reg 30 LOI_IFPL",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/02/GCSL-Reg-30-LOI_IFPL.pdf"
      },
      {
        "label": "GCSL NP Advertisement EGM 2024 - Reg 30",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/03/GCSL-NP-Advertisement-EGM-2024-Reg-30.pdf"
      },
      {
        "label": "GCSL - TWC 31032024",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/04/GCSL-TWC-31032024.pdf"
      },
      {
        "label": "GCSL_Reg_30_CS_Resignation_01042024",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/04/GCSL_Reg_30_CS_Resignation_01042024.pdf"
      },
      {
        "label": "GCSL_Reg30_01042024",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/04/GCSL_Reg30_01042024.pdf"
      },
      {
        "label": "SDD_Certificate_March 2024",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/04/SDD_Certificate_March-2024.pdf"
      },
      {
        "label": "GCSL_Compliance Certificate 7(3)_31032024_Final",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/04/GCSL_Compliance-Certificate-73_31032024_Final.pdf"
      },
      {
        "label": "GCSL_SAST_Reg31(4)_Declaration31032024",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/04/GCSL_SAST_Reg314_Declaration31032024.pdf"
      },
      {
        "label": "GCSL_Certificate_Reg 40(9)_31032024",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/04/GCSL_Certificate_Reg-409_31032024.pdf"
      },
      {
        "label": "GCSL_Authorisation Under Reg 30 (5)",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/04/GCSL_Authorisation-Under-Reg-30-5.pdf"
      },
      {
        "label": "ASCR-GCSL 2024",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/07/ASCR-GCSL-2024.pdf"
      },
      {
        "label": "RTA IGR Letter 30062023",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/01/RTA-IGR-Letter-30062023.pdf"
      },
      {
        "label": "RTA IGR Letter 30092023",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/01/RTA-IGR-Letter-30092023.pdf"
      },
      {
        "label": "RTA IGR Letter 31122023",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/01/RTA-IGR-Letter-31122023.pdf"
      },
      {
        "label": "GCSL_RTA_Reg_13(3) March 2024",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/04/GCSL_RTA_Reg_133-March-2024.pdf"
      },
      {
        "label": "BM Intimation 08012023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-Intimation-08012023.pdf"
      },
      {
        "label": "BM Intimation 06102022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-Intimation-06102022.pdf"
      },
      {
        "label": "GCSL-BM-intimation_17062022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-intimation_17062022.pdf"
      },
      {
        "label": "BM Intimation-18062022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL_BMIntimation-18062022.pdf"
      },
      {
        "label": "BM Intimation 08012023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BMIntimation-08012023.pdf"
      },
      {
        "label": "BM Intimation 06102022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BMIntimation-06102022.pdf"
      },
      {
        "label": "BM Intimation 27042022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-Intimation-27042022.pdf"
      },
      {
        "label": "GCSL BM Intimation 14082022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-Intimation-14082022.pdf"
      },
      {
        "label": "BM Outcome 30072022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-Outcome-30072022.pdf"
      },
      {
        "label": "BM Outcome 05092022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-Outcome-05092022.pdf"
      },
      {
        "label": "BM outcome 06102022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-outcome-06102022.pdf"
      },
      {
        "label": "Outcome of BM 07022023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-Outcome-of-BM-07022023.pdf"
      },
      {
        "label": "BM Outcome 08012023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-Outcome-08012023.pdf"
      },
      {
        "label": "BM outcome 09092022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-outcome-09092022.pdf"
      },
      {
        "label": "BM Outcome-17062022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-Outcome-17062022.pdf"
      },
      {
        "label": "BM Outcome-18062022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BMOutcome-18062022.pdf"
      },
      {
        "label": "BM outcome for FR of 30062022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-outcome-for-FR-of-30062022.pdf"
      },
      {
        "label": "BM outcome for FR of 30092022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-outcome-for-FR-of-30092022.pdf"
      },
      {
        "label": "BM outcome for FR of 31122022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-outcome-for-FR-of-31122022.pdf"
      },
      {
        "label": "BM Outcome 18022023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/GCSL-Outcome-of-BM-18022023.pdf"
      },
      {
        "label": "AGM 2022 Proceedings",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-AGM-2022-proceedings.pdf"
      },
      {
        "label": "AGM 2022 Voting Results",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-AGM-2022-voting-results.pdf"
      },
      {
        "label": "GCSL AGM Notice 2022-23",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/GCSL-AGM-Notice-2022-23.pdf"
      },
      {
        "label": "Reconciliation of SCAR for 30062022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Reconciliation-of-SCAR-for-30062022.pdf"
      },
      {
        "label": "Reconciliation of SCAR for 30092022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Reconciliation-of-SCAR-for-30092022.pdf"
      },
      {
        "label": "Reconciliation of SCAR for 31122022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Reconciliation-of-SCAR-for-31122022.pdf"
      },
      {
        "label": "GCSL-Reco-31032023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/GCSL-Reco-31032023.pdf"
      },
      {
        "label": "Certificate 74(5) for 30062022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Certificate-745-for-30062022.pdf"
      },
      {
        "label": "Certificate 74(5) for 30092022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Certificate-745-for-30092022.pdf"
      },
      {
        "label": "Certificate 74(5) for 31122022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Certificate-745-for-31122022.pdf"
      },
      {
        "label": "GCSL Certificate 74(5) 31032023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/GCSL-Certificate-745-31032023.pdf"
      },
      {
        "label": "CS resignation 30062022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-CS-resignation-30062022.pdf"
      },
      {
        "label": "Announcement BTPL Acq",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Beembox-Acquisition-Announcement.pdf"
      },
      {
        "label": "Announcement BTPL acq 11022023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Announcement-BTPL-acq-11022023.pdf"
      },
      {
        "label": "Director Resignation_21.06.2022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/DirectorResignation_21.06.2022.pdf"
      },
      {
        "label": "TWC-31122022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/TWC-31122022.pdf"
      },
      {
        "label": "TWC 30062022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/TWC-30062022.pdf"
      },
      {
        "label": "GCSL Certificate 7(3) signed",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/GCSL-Certificate-73-signed.pdf"
      },
      {
        "label": "GCSL 40(9) 31032023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/GCSL-409-31032023.pdf"
      },
      {
        "label": "GCSL ASCR 31032023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/GCSL-ASCR-31032023.pdf"
      },
      {
        "label": "SDD Certificate Q4",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/SDD-Certificate-Q4.pdf"
      },
      {
        "label": "RTA IGR Letter 31032023",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/01/RTA-IGR-Letter-31032023-3.pdf"
      },
      {
        "label": "RTA IGR Letter 30092022",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/01/RTA-IGR-Letter-30092022-1.pdf"
      },
      {
        "label": "RTA IGR Letter 31122022",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/01/RTA-IGR-Letter-31122022.pdf"
      },
      {
        "label": "RTA IGR Letter 30062022",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/01/RTA-IGR-Letter-30062022.pdf"
      },
      {
        "label": "BM Intimation 13052022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-Intimation-13052022.pdf"
      },
      {
        "label": "BM Intimation addendum 13052022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-Intimation-addendum-13052022.pdf"
      },
      {
        "label": "BM Intimation 09102021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-Intimation-09102021.pdf"
      },
      {
        "label": "BM Intimation 13112021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-Intimation-13112021.pdf"
      },
      {
        "label": "BM Outcome 18082021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-Outcome-18082021.pdf"
      },
      {
        "label": "BM Outcome 27102021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-Outcome-27102021.pdf"
      },
      {
        "label": "BM Outcome 13112021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-Outcome-13112021.pdf"
      },
      {
        "label": "BM Outcome 25062021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-Outcome-25062021.pdf"
      },
      {
        "label": "BM Outcome 13052022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-Outcome-13052022.pdf"
      },
      {
        "label": "BM Continuation 14052022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-Continuation-14052022.pdf"
      },
      {
        "label": "AGM 2021 Book closure",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-AGM-2021-Book-closure.pdf"
      },
      {
        "label": "AGM 2021 notice",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-AGM-2021-notice.pdf"
      },
      {
        "label": "AGM 2021 Proceedings",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-AGM-2021-Proceedings.pdf"
      },
      {
        "label": "AGM 2021 Voting results",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-AGM-2021-Voting-results.pdf"
      },
      {
        "label": "Reco. of SCAR for 31032022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Reco.-of-SCAR-for-31032022.pdf"
      },
      {
        "label": "Reco. of SCAR for 31122021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Reco.-of-SCAR-for-31122021.pdf"
      },
      {
        "label": "Reco. of SCAR for 30092021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Reco.-of-SCAR-for-30092021.pdf"
      },
      {
        "label": "Reco. of SCAR for 30062021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Reco.-of-SCAR-for-31062021.pdf"
      },
      {
        "label": "Certificate 74 (5) for 30062021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Certificate-74-5-for-30062021.pdf"
      },
      {
        "label": "Certificate 74 (5) for 30092021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Certificate-74-5-for-30092021.pdf"
      },
      {
        "label": "Certificate 74 (5) for 31032022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Certificate-74-5-for-31032022.pdf"
      },
      {
        "label": "Certificate 74 (5) for 31122021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Certificate-74-5-for-31122021.pdf"
      },
      {
        "label": "Secretarial Compliance Report for 31032022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Secretarial-COmpliance-Report-for-31032022.pdf"
      },
      {
        "label": "Certificate Reg 7(3) for 30092021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Certificate-Reg-73-for-30092021.pdf"
      },
      {
        "label": "Certificate Reg 7(3) for 31032022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Certificate-Reg-73-for-31032022.pdf"
      },
      {
        "label": "Certificate 40(10) for 31032022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Sertificate-4010-for-31032022.pdf"
      },
      {
        "label": "BM intimation postponement 31072020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSM-BM-intimation-postponement-31072020.pdf"
      },
      {
        "label": "BM Intimation 29062020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-Intimation-29062020.pdf"
      },
      {
        "label": "BM Intimation 10112020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-Intimation-10112020.pdf"
      },
      {
        "label": "BM Outcome 26052020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-Outcome-26052020.pdf"
      },
      {
        "label": "BM Outcome 31072020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-Outcome-31072020.pdf"
      },
      {
        "label": "BM Outcome 04092020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BM-Outcome-04092020.pdf"
      },
      {
        "label": "BM Outcome-09122020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-Outcome-09122020.pdf"
      },
      {
        "label": "AGM 2020 Proceedings",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-AGM-2020-Proceedings.pdf"
      },
      {
        "label": "AGM 2020 voting results",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-AGM-2020-voting-results.pdf"
      },
      {
        "label": "Notice of AGM 2020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-Notice-of-AGM-2020.pdf"
      },
      {
        "label": "Reco. of SCAR for 30062020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Reco.-of-SCAR-for-30062020.pdf"
      },
      {
        "label": "Reco. of SCAR for 31032021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Reco.-of-SCAR-for-31032021.pdf"
      },
      {
        "label": "Reco. of SCAR for 31122020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Reco.-of-SCAR-for-31122020.pdf"
      },
      {
        "label": "Certificate Reg 74(5) for 30062020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Certificate-Reg-745-for-30062020.pdf"
      },
      {
        "label": "Certificate Reg 74(5) for 30092020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Certificate-Reg-745-for-30092020.pdf"
      },
      {
        "label": "Certificate Reg 74(5) for 31032021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Certificate-Reg-745-for-31032021.pdf"
      },
      {
        "label": "Certificate Reg 74(5) for 31122020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Certificate-Reg-745-for-31122020.pdf"
      },
      {
        "label": "CoVID-19 Disclosure_11072020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/CoVID-19-Disclosure_11072020.pdf"
      },
      {
        "label": "TWC-30062020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/TWC-30062020.pdf"
      },
      {
        "label": "TWC-31032021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/TWC-31032021.pdf"
      },
      {
        "label": "TWC 30092020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/TWC-30092020.pdf"
      },
      {
        "label": "Disclosure 40(9) of SEBI LODR for 30092020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Disclosure-409-of-SEBI-LODR-for-30092020.pdf"
      },
      {
        "label": "Resignation of Mr. Suyash Chhajed 09122020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-Resignation-of-Mr.-Suyash-Chhajed-09122020.pdf"
      },
      {
        "label": "Reg 40-10-31032021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Reg-40-10-31032021.pdf"
      },
      {
        "label": "RPT for 31032019",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/RPT-for-31032019.pdf"
      },
      {
        "label": "RPT for 30092020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/RPT-for-30092020.pdf"
      },
      {
        "label": "Certificate Reg7(3)_ 30092020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Certificate-Reg73_-30092020.pdf"
      },
      {
        "label": "Certificate Reg7(3)_ 31032021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Certificate-Reg73_-31032021.pdf"
      },
      {
        "label": "Disclosure 40(9) of SEBI LODR for 30092019",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Disclosure-409-of-SEBI-LODR-for-30092019.pdf"
      },
      {
        "label": "Disclosure_76_of_SEBI_DP_Rfor 30092019",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Disclosure_76_of_SEBI_DP_Rfor-30092019.pdf"
      },
      {
        "label": "Compliance Certificate Reg 74 (5) for 31032020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL_Compliance-Certificate-Reg-74-5-for-31032020.pdf"
      },
      {
        "label": "Reco. of SCAR t for 31122019",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL_Reconciliation-of-SCAR-t-for-31122019.pdf"
      },
      {
        "label": "Reco. of_SCAR for 31032020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL_Reconciliation_of_SCAR-for-31032020.pdf"
      },
      {
        "label": "Certificate 74(5) for 30092019",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL_Certificate-745-for-30092019.pdf"
      },
      {
        "label": "Certificate 74(5) for 30092020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL_Certificate-745-for-30092020.pdf"
      },
      {
        "label": "TWC 31032020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-BSE-Intimation-for-TWC-31032020.pdf"
      },
      {
        "label": "Certificate 7 (3)_for 31032020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-Compliance-7-3_for-31032020.pdf"
      },
      {
        "label": "Certificate under Reg. 40(9) for 31032020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL_Certificate-under-Reg.-409-for-31032020.pdf"
      },
      {
        "label": "Certificate under 7(3) for 30092019",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/Certificate-under-73-for-30092019.pdf"
      }
    ]
  },
  "investor-relations": {
    "slug": "investor-relations",
    "title": "Investor Relations",
    "sourceUrl": "https://galacticocorp.com/demo/investor-relations/",
    "blocks": [
      {
        "tag": "li",
        "text": "Code and Policies"
      },
      {
        "tag": "li",
        "text": "Corporate Governance"
      },
      {
        "tag": "li",
        "text": "Investor Relations"
      },
      {
        "tag": "li",
        "text": "Annual Reports"
      },
      {
        "tag": "li",
        "text": "Shareholding Pattern"
      },
      {
        "tag": "li",
        "text": "Prospectus"
      },
      {
        "tag": "h2",
        "text": "Institutional Investors & Analysts may contact"
      },
      {
        "tag": "li",
        "text": "Vishal Sancheti"
      },
      {
        "tag": "li",
        "text": "Office No. 68, 6th Floor, Business Bay, Shri Hari Narayan Kute Marg, Tidke Colony, Nashik (MH) - 422002"
      },
      {
        "tag": "h2",
        "text": "Grievance redressal"
      },
      {
        "tag": "li",
        "text": "Company Secretary And Compliance Officer ( Ms. Pooja Pavan Rathi)"
      },
      {
        "tag": "h2",
        "text": "Secretarial Department"
      },
      {
        "tag": "h2",
        "text": "Registrar & Transferor Agent (RTA)"
      },
      {
        "tag": "li",
        "text": "Bigshare Services Pvt. Ltd."
      },
      {
        "tag": "li",
        "text": "1st Floor, Bharat Tin Works Building, Opp. Vasant Oasis, Makwana Road, Marol, Andheri East, Mumbai (MH) – 400 059"
      },
      {
        "tag": "li",
        "text": "investor@bigshareonline.com"
      },
      {
        "tag": "li",
        "text": "022 62638200"
      },
      {
        "tag": "h1",
        "text": "COMPOSITION OF COMMITTEES"
      },
      {
        "tag": "h2",
        "text": "Audit Committee"
      },
      {
        "tag": "h2",
        "text": "1. Nilam Avinash Ghundiyal – Chairperson 2. Laxmikant Dasrao Bhakre – Member 3. Vipul Dileep Lathi – Member"
      },
      {
        "tag": "h2",
        "text": "Stakeholders Relationship Committee"
      },
      {
        "tag": "h2",
        "text": "1. Nilam Avinash Ghundiyal – Chairperson 2. Krishna Shyam Sunder Rathi – Mmeber 3. Vipul Dileep Lathi – Member"
      },
      {
        "tag": "h2",
        "text": "Nomination and Remuneration Committee"
      },
      {
        "tag": "h2",
        "text": "1. Laxmikant Dasrao Bhakre – Chairperson 2. Nilam Avinash Ghundiyal – Member 3. Vipul Dileep Lathi – Member"
      }
    ],
    "docs": []
  },
  "investor-grievance": {
    "slug": "investor-grievance",
    "title": "Investor Grievance",
    "sourceUrl": "https://galacticocorp.com/demo/investor-grievance/",
    "blocks": [
      {
        "tag": "h2",
        "text": "Merchant Banking - March 2026"
      },
      {
        "tag": "h3",
        "text": "Investors Complaints Data Equity"
      },
      {
        "tag": "h3",
        "text": "Investors Complaints Data Debt"
      },
      {
        "tag": "h2",
        "text": "Listed company - March 2026"
      },
      {
        "tag": "h3",
        "text": "Investors Complaints Data Listed Company"
      },
      {
        "tag": "h2",
        "text": "Merchant Banking - April 2026"
      },
      {
        "tag": "h2",
        "text": "Listed company - April 2026"
      },
      {
        "tag": "h2",
        "text": "Investor Grievance- 2024 - 2025"
      },
      {
        "tag": "h2",
        "text": "Investor Grievance- April 2025"
      },
      {
        "tag": "h2",
        "text": "Investor Grievance- August 2025"
      },
      {
        "tag": "h2",
        "text": "Investor Grievance- Feb 2025"
      },
      {
        "tag": "h2",
        "text": "Investor Grievance- Jan 2025"
      },
      {
        "tag": "h2",
        "text": "Investor Grievance- July 2025"
      },
      {
        "tag": "h2",
        "text": "Investor Grievance- June 2025"
      },
      {
        "tag": "h2",
        "text": "Investor Grievance- March 2025"
      },
      {
        "tag": "h2",
        "text": "Investor Grievance- May 2025"
      },
      {
        "tag": "h2",
        "text": "Investor Grievance- October 2025"
      },
      {
        "tag": "h2",
        "text": "Investor Grievance- September 2025"
      },
      {
        "tag": "h2",
        "text": "Listed Company -April 2025"
      },
      {
        "tag": "h2",
        "text": "Listed Company -August 2025"
      },
      {
        "tag": "h2",
        "text": "Listed Company -Feb 2025"
      },
      {
        "tag": "h2",
        "text": "Listed Company -Jan 2025"
      },
      {
        "tag": "h2",
        "text": "Listed Company -July 2025"
      },
      {
        "tag": "h2",
        "text": "Listed Company -June 2025"
      },
      {
        "tag": "h2",
        "text": "Listed Company -March 2025"
      },
      {
        "tag": "h2",
        "text": "Listed Company -May 2025"
      },
      {
        "tag": "h2",
        "text": "Listed Company -October 2025"
      },
      {
        "tag": "h2",
        "text": "Listed Company -September 2025"
      },
      {
        "tag": "h2",
        "text": "Merchant Banking- April 2024"
      },
      {
        "tag": "h3",
        "text": "Investors Complaints Data Debt-1-13"
      },
      {
        "tag": "h2",
        "text": "Merchant Banking- August 2024"
      },
      {
        "tag": "h3",
        "text": "Investors-Complaints-Data-Debt"
      },
      {
        "tag": "h2",
        "text": "Merchant Banking- Dec 2024"
      },
      {
        "tag": "h2",
        "text": "Merchant Banking- Feb 2024"
      },
      {
        "tag": "h2",
        "text": "Merchant Banking- Jan 2024"
      },
      {
        "tag": "h2",
        "text": "Merchant Banking- July 2024"
      },
      {
        "tag": "h2",
        "text": "Merchant Banking- June 2024"
      },
      {
        "tag": "h2",
        "text": "Merchant Banking- March 2024"
      },
      {
        "tag": "h2",
        "text": "Merchant Banking- May 2024"
      },
      {
        "tag": "h2",
        "text": "Merchant Banking- Nov 2024"
      },
      {
        "tag": "h2",
        "text": "Merchant Banking- Oct 2024"
      },
      {
        "tag": "h2",
        "text": "Merchant Banking- Sept 2024"
      },
      {
        "tag": "h2",
        "text": "Listed Company-2024"
      },
      {
        "tag": "h2",
        "text": "Listed Company- May 2024"
      },
      {
        "tag": "h2",
        "text": "Listed Company-Feb 2024"
      },
      {
        "tag": "h2",
        "text": "Listed Company- Sep 2024"
      },
      {
        "tag": "h2",
        "text": "Listed Company-Oct 2024"
      },
      {
        "tag": "h2",
        "text": "Listed Company- Nov 2024"
      },
      {
        "tag": "h2",
        "text": "Listed Company-June 2024"
      },
      {
        "tag": "h2",
        "text": "Listed Company- July 2024"
      },
      {
        "tag": "h2",
        "text": "Listed Company-Dec 2024"
      },
      {
        "tag": "h2",
        "text": "Listed Company- Aug 2024"
      },
      {
        "tag": "h2",
        "text": "Listed Company- Nov"
      },
      {
        "tag": "h3",
        "text": "Investors-Complaints-Data- Listed Company"
      },
      {
        "tag": "h2",
        "text": "Investors-Complaints-Data-Equity"
      },
      {
        "tag": "h2",
        "text": "Merchant Banking"
      },
      {
        "tag": "h2",
        "text": "Merchant Banking- Dec"
      },
      {
        "tag": "h2",
        "text": "Merchant Banking- May"
      },
      {
        "tag": "h2",
        "text": "Listed company - May 2026"
      }
    ],
    "docs": [
      {
        "label": "Investors-Complaints-Data-Equity.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2025/Investors-Complaints-Data-Equity.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2025/Investors-Complaints-Data-Debt.pdf"
      },
      {
        "label": "Investors-Complaints-Data-%20Listed%20Company.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2025/Investors-Complaints-Data-%20Listed%20Company.pdfhttps://galacticocorp.com/wp-content/uploads/2025/Investors-Complaints-Data-%20Listed%20Company.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1.docx.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Equity-1.docx.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Debt-1.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Listed-Company.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Listed-Company.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Debt.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Equity.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1-1.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Debt-1-1.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Equity-1.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1-2.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Debt-1-2.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1-1.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Equity-1-1.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1-3.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Debt-1-3.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1-2.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Equity-1-2.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1-4.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Debt-1-4.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1-3.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Equity-1-3.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1-5.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Debt-1-5.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1-4.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Equity-1-4.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1-6.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Debt-1-6.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1-5.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Equity-1-5.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1-7.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Debt-1-7.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1-6.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Equity-1-6.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1-9.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Debt-1-9.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1-8.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Equity-1-8.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1-10.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Debt-1-10.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1-9.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Equity-1-9.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1-11.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Debt-1-11.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1-10.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Equity-1-10.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Listed-Company-1.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Listed-Company-1.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Listed-Company-2.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Listed-Company-2.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Listed-Company-3.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Listed-Company-3.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Listed-Company-4.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Listed-Company-4.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Listed-Company-5.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Listed-Company-5.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Listed-Company-6.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Listed-Company-6.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Listed-Company-7.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Listed-Company-7.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Listed-Company-8.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Listed-Company-8.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Listed-Company-9.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Listed-Company-9.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Listed-Company-10.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Listed-Company-10.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1-13.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Debt-1-13.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1-11.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Equity-1-11.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1-12.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Equity-1-12.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1-15.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Debt-1-15.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1-13.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Equity-1-13.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1-16.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Debt-1-16.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1-14.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Equity-1-14.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1-17.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Debt-1-17.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1-15.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Equity-1-15.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1-18.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Debt-1-18.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1-16.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Equity-1-16.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1-19.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Debt-1-19.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1-17.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Equity-1-17.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1-21.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Debt-1-21.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1-19.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Equity-1-19.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1-22.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Debt-1-22.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1-21.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Equity-1-21.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1-23.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Debt-1-23.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1-22.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Equity-1-22.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1-24.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Debt-1-24.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1-24.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Equity-1-24.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Listed-Company-11.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Listed-Company-11.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Listed-Company-May-docx.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Listed-Company-May-docx.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Listed-Company-Feb-docx.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Listed-Company-Feb-docx.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Listed-Company-September-docx.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Listed-Company-September-docx.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Listed-Company-Octoberdocx.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Listed-Company-Octoberdocx.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Listed-Company-November-docx.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Listed-Company-November-docx.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Listed-Company-June-docx.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Listed-Company-June-docx.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Listed-Company-July-docx.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Listed-Company-July-docx.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Listed-Company-December-docx.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Listed-Company-December-docx.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Listed-Company-August-docx.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Investors-Complaints-Data-Listed-Company-August-docx.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Listed-Company-November.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Investors-Complaints-Data-Listed-Company-November.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Investors-Complaints-Data-Equity-1.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Investors-Complaints-Data-Debt-1.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1-1.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Investors-Complaints-Data-Equity-1-1.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1-1.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Investors-Complaints-Data-Debt-1-1.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1-2.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Investors-Complaints-Data-Equity-1-2.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1-2.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Investors-Complaints-Data-Debt-1-2.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Debt-1-3.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Investors-Complaints-Data-Debt-1-3.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Equity-1-3.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Investors-Complaints-Data-Equity-1-3.pdf"
      },
      {
        "label": "Investors-Complaints-Data-Listed-Company-1.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Investors-Complaints-Data-Listed-Company-1.pdf"
      }
    ]
  },
  "annual-reports": {
    "slug": "annual-reports",
    "title": "Annual Reports",
    "sourceUrl": "https://galacticocorp.com/demo/annual-reports/",
    "blocks": [
      {
        "tag": "li",
        "text": "Code and Policies"
      },
      {
        "tag": "li",
        "text": "Corporate Governance"
      },
      {
        "tag": "li",
        "text": "Investor Relations"
      },
      {
        "tag": "li",
        "text": "Annual Reports"
      },
      {
        "tag": "li",
        "text": "Shareholding Pattern"
      },
      {
        "tag": "li",
        "text": "Prospectus"
      },
      {
        "tag": "h1",
        "text": "Annual Reports_Financial Year 2025-2026"
      },
      {
        "tag": "h2",
        "text": "Notice of AGM and Annual Report_2025-26"
      },
      {
        "tag": "h2",
        "text": "GCSL Annual Report F.Y. 2022-2023"
      },
      {
        "tag": "h1",
        "text": "SHBL"
      },
      {
        "tag": "h2",
        "text": "SHBL Audit Report 2022-23"
      },
      {
        "tag": "h1",
        "text": "IFPL (SUBSIDIARY)"
      },
      {
        "tag": "h2",
        "text": "IFPL - Audit Report - FY 2022-23"
      },
      {
        "tag": "h1",
        "text": "PPCPL (STEP DOWN SUBSIDIARY)"
      },
      {
        "tag": "h2",
        "text": "PPCPL Financial Statements 2022-23"
      },
      {
        "tag": "h1",
        "text": "Audit Repoort - PPCPL 2024-25"
      },
      {
        "tag": "h1",
        "text": "Annual report - SHBPL 24-25"
      },
      {
        "tag": "h1",
        "text": "Annual Report-2024-25-GCSL"
      },
      {
        "tag": "h2",
        "text": "Annual Report_2024-25_GCSL"
      },
      {
        "tag": "h2",
        "text": "SHBL Finanical Statements 2021-2022"
      },
      {
        "tag": "h1",
        "text": "GCSL"
      },
      {
        "tag": "h2",
        "text": "GCSL Annual Report F.Y. 2021-2022"
      },
      {
        "tag": "h2",
        "text": "Instant Finserve Private Limited F.Y. 2021-2022"
      },
      {
        "tag": "h2",
        "text": "Palwe Pest Control Private Limited F.Y. 2021-2022"
      },
      {
        "tag": "h2",
        "text": "GCSL Annual Report F.Y. 2020-2021"
      },
      {
        "tag": "h2",
        "text": "Instant Finserve Private Limited F.Y. 2020-2021"
      },
      {
        "tag": "h1",
        "text": "SHBL (SUBSIDIARY)"
      },
      {
        "tag": "h2",
        "text": "Seven Hills Beverages Limited F.Y. 2020-2021"
      },
      {
        "tag": "h2",
        "text": "Palwe Pest Control Private Limited F.Y. 2020-2021"
      },
      {
        "tag": "h2",
        "text": "GCSL Annual Report F.Y. 2019-2020"
      },
      {
        "tag": "h2",
        "text": "Instant Finserve private Limited F.Y. 2019-2020"
      },
      {
        "tag": "h2",
        "text": "Seven Hills Beverages Limited F.Y. 2019-2020"
      },
      {
        "tag": "h2",
        "text": "Palwe Pest Control Private Limited F.Y. 2019-2020"
      }
    ],
    "docs": [
      {
        "label": "Notice of AGM and Annual Report_2025-26",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/08/Notice-of-AGM-and-Annual-Report_2025-26.pdf"
      },
      {
        "label": "GCSL Annual Report F.Y. 2022-2023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/GCSL-AR-2022-2023-V3.pdf"
      },
      {
        "label": "SHBL Audit Report 2022-23",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/SHBL-Audit-Report-2022-23.pdf"
      },
      {
        "label": "IFPL - Audit Report - FY 2022-23",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/IFPL-Audit-Report-FY-2022-23.pdf"
      },
      {
        "label": "PPCPL Financial Statements 2022-23",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/PPCPL-Financial-Statements-2022-23.pdf"
      },
      {
        "label": "Audit Repoort - PPCPL 2024-25",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Audit-Repoort-PPCPL-2024-25.pdf"
      },
      {
        "label": "Audit Repoort - PPCPL 2024-25",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Audit-Report-SHBPL-2024-25.pdf"
      },
      {
        "label": "Annual Report_2024-25_GCSL",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Annual-Report_2024-25_GCSL.pdf"
      },
      {
        "label": "SHBL Finanical Statements 2021-2022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/SHBL-Finanical-Statements-2021-2022.pdf"
      },
      {
        "label": "GCSL Annual Report F.Y. 2021-2022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/3.-GCSL-Annual-Report-2021-22.pdf"
      },
      {
        "label": "Instant Finserve Private Limited F.Y. 2021-2022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/IFPL-Financial-Statements-2021-2022_c-1.pdf"
      },
      {
        "label": "Palwe Pest Control Private Limited F.Y. 2021-2022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/PPCPL-Financial-Statements-2021-2022_c.pdf"
      },
      {
        "label": "GCSL Annual Report F.Y. 2020-2021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/2.-GCSL-Annual-Report-2020-21.pdf"
      },
      {
        "label": "Instant Finserve Private Limited F.Y. 2020-2021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/IFPL-Financial-Statements-2020-2021_c.pdf"
      },
      {
        "label": "Seven Hills Beverages Limited F.Y. 2020-2021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/SHPL-Financial-Statements-2020-2021_compressed.pdf"
      },
      {
        "label": "Palwe Pest Control Private Limited F.Y. 2020-2021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/PPCPL-Financial-Statements-2020-2021_c.pdf"
      },
      {
        "label": "GCSL Annual Report F.Y. 2019-2020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/1.-GCSL-Annual-Report-2019-20.pdf"
      },
      {
        "label": "Instant Finserve private Limited F.Y. 2019-2020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/IFPL-Financial-Statements-2019-2020_c.pdf"
      },
      {
        "label": "Seven Hills Beverages Limited F.Y. 2019-2020",
        "url": "https://galacticocorp.com/wp-content/uploads/2021/06/Seven-Hills-Beverages-Ltd.-FY-2019-20.pdf"
      },
      {
        "label": "Palwe Pest Control Private Limited F.Y. 2019-2020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/PPCPL-Financial-Statements-2019-2020_c.pdf"
      }
    ]
  },
  "shareholding-pattern": {
    "slug": "shareholding-pattern",
    "title": "Shareholding Pattern",
    "sourceUrl": "https://galacticocorp.com/demo/shareholding-pattern/",
    "blocks": [
      {
        "tag": "li",
        "text": "Code and Policies"
      },
      {
        "tag": "li",
        "text": "Corporate Governance"
      },
      {
        "tag": "li",
        "text": "Investor Relations"
      },
      {
        "tag": "li",
        "text": "Annual Reports"
      },
      {
        "tag": "li",
        "text": "Shareholding Pattern"
      },
      {
        "tag": "li",
        "text": "Prospectus"
      },
      {
        "tag": "h1",
        "text": "SHareholding pattern"
      },
      {
        "tag": "h2",
        "text": "SHP_NEW_UTILITY"
      },
      {
        "tag": "h2",
        "text": "Shareholding Pattern_30062025"
      },
      {
        "tag": "h2",
        "text": "GCSL SHP_JUNE 30"
      },
      {
        "tag": "h2",
        "text": "SHP 30062023"
      },
      {
        "tag": "h2",
        "text": "GCSL SHP 30092023"
      },
      {
        "tag": "h2",
        "text": "GCSL SHP 31122023"
      },
      {
        "tag": "h2",
        "text": "GCSL_SHP_31032024"
      },
      {
        "tag": "h2",
        "text": "GCSL SHP 30062022"
      },
      {
        "tag": "h2",
        "text": "GCSL SHP 30092022"
      },
      {
        "tag": "h2",
        "text": "GCSL SHP 31122022"
      },
      {
        "tag": "h2",
        "text": "SHP 31032023"
      },
      {
        "tag": "h2",
        "text": "GCSL SHP 31032022"
      },
      {
        "tag": "h2",
        "text": "GCSL-SHP-30062021"
      },
      {
        "tag": "h2",
        "text": "GCSL-SHP-30092021"
      },
      {
        "tag": "h2",
        "text": "GCSL SHP 31122021"
      },
      {
        "tag": "h2",
        "text": "GCSL-SHP-30092020"
      },
      {
        "tag": "h2",
        "text": "GCSL-SHP-31122020"
      },
      {
        "tag": "h2",
        "text": "GCSL_SHP-31032021"
      },
      {
        "tag": "h2",
        "text": "GCSL-SHP-31032020"
      }
    ],
    "docs": [
      {
        "label": "Shareholding Pattern_30062025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Shareholding-Pattern_30062025.pdf"
      },
      {
        "label": "GCSL SHP_JUNE 30",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/07/GCSL-SHP_JUNE-30.pdf"
      },
      {
        "label": "SHP 30062023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/SHP-30062023.pdf"
      },
      {
        "label": "GCSL SHP 30092023",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/04/GCSL-SHP-30092023.pdf"
      },
      {
        "label": "GCSL SHP 31122023",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/04/GCSL-SHP-31122023.pdf"
      },
      {
        "label": "GCSL_SHP_31032024",
        "url": "https://galacticocorp.com/wp-content/uploads/2024/04/GCSL_SHP_31032024.pdf"
      },
      {
        "label": "GCSL SHP 30062022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-SHP-30062022.pdf"
      },
      {
        "label": "GCSL SHP 30092022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-SHP-30092022.pdf"
      },
      {
        "label": "GCSL SHP 31122022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-SHP-31122022.pdf"
      },
      {
        "label": "SHP 31032023",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/SHP-31032023.pdf"
      },
      {
        "label": "GCSL SHP 31032022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-SHP-31032022.pdf"
      },
      {
        "label": "GCSL-SHP-30062021",
        "url": "https://galacticocorp.com/wp-content/uploads/2022/01/GCSL-SHP-30062021.pdf"
      },
      {
        "label": "GCSL-SHP-30092021",
        "url": "https://galacticocorp.com/wp-content/uploads/2022/01/GCSL-SHP-30092021.pdf"
      },
      {
        "label": "GCSL SHP 31122021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/GCSL-SHP-31122021.pdf"
      },
      {
        "label": "GCSL-SHP-30092020",
        "url": "https://galacticocorp.com/wp-content/uploads/2021/09/GCSL-SHP-30092020.pdf"
      },
      {
        "label": "GCSL-SHP-31122020",
        "url": "https://galacticocorp.com/wp-content/uploads/2021/09/GCSL-SHP-31122020.pdf"
      },
      {
        "label": "GCSL_SHP-31032021",
        "url": "https://galacticocorp.com/wp-content/uploads/2021/09/GCSL_SHP-31032021.pdf"
      },
      {
        "label": "GCSL-SHP-31032020",
        "url": "https://galacticocorp.com/wp-content/uploads/2021/09/GCSL-SHP-31032020.pdf"
      }
    ]
  },
  "prospectus": {
    "slug": "prospectus",
    "title": "Prospectus",
    "sourceUrl": "https://galacticocorp.com/demo/prospectus/",
    "blocks": [
      {
        "tag": "li",
        "text": "Code and Policies"
      },
      {
        "tag": "li",
        "text": "Corporate Governance"
      },
      {
        "tag": "li",
        "text": "Investor Relations"
      },
      {
        "tag": "li",
        "text": "Annual Reports"
      },
      {
        "tag": "li",
        "text": "Shareholding Pattern"
      },
      {
        "tag": "li",
        "text": "Prospectus"
      },
      {
        "tag": "h3",
        "text": "Draft Red Herring Prospectus"
      },
      {
        "tag": "h3",
        "text": "Prospectus (Galactico)"
      }
    ],
    "docs": [
      {
        "label": "Draft-Prospectus-Galactico-Corporate-Services-Limited.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2020/08/Draft-Prospectus-Galactico-Corporate-Services-Limited.pdf"
      },
      {
        "label": "Prospectus-Galactico-Corporate-Services-Limited-Final.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2020/08/Prospectus-Galactico-Corporate-Services-Limited-Final.pdf"
      }
    ]
  },
  "track-record": {
    "slug": "track-record",
    "title": "Track Record",
    "sourceUrl": "https://galacticocorp.com/demo/track-record/",
    "blocks": [
      {
        "tag": "h2",
        "text": "Information as required to be disclosed as per SEBI circular no. CIR/MIRSD/1/2012 dated January 10, 2012"
      },
      {
        "tag": "h2",
        "text": "All you need to Know:"
      },
      {
        "tag": "li",
        "text": "Atal Realtech Limited"
      },
      {
        "tag": "li",
        "text": "Shreenath Paper Products Limited"
      },
      {
        "tag": "li",
        "text": "Prachay Capital Limited"
      }
    ],
    "docs": [
      {
        "label": "Atal Realtech Limited",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/04/Trackformat_ARL.pdf"
      },
      {
        "label": "Shreenath Paper Products Limited",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/04/Shreenath-Paper-Products-Limited.pdf"
      },
      {
        "label": "Shreenath Paper Products Limited",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Shreenath-Paper-Products-Limited.pdf"
      },
      {
        "label": "Prachay Capital Limited",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Prachay-Capital-Track-Record.pdf"
      }
    ]
  },
  "right-issue": {
    "slug": "right-issue",
    "title": "RIGHT ISSUE",
    "sourceUrl": "https://galacticocorp.com/demo/right-issue/",
    "blocks": [
      {
        "tag": "h2",
        "text": "Right Issue"
      },
      {
        "tag": "p",
        "text": "2025-2026"
      }
    ],
    "docs": [
      {
        "label": "BoardMeetingIntimation_Right",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/04/BoardMeetingIntimation_Right-Issue_23072025.pdf"
      },
      {
        "label": "GCSL_IntimationofRescheduleofBM_26072025",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/04/GCSL_IntimationofRescheduleofBM_26072025.pdf"
      },
      {
        "label": "Postalballotnotice_GCSL_30072025.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/04/Postalballotnotice_GCSL_30072025.pdf"
      },
      {
        "label": "Draft_Letter_of_Offer",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Draft_Letter_of_Offer.pdf"
      },
      {
        "label": "Record date intimation to BSE",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/06/Record-date-intimation-to-BSE.pdf"
      }
    ]
  },
  "board-meeting-intimation": {
    "slug": "board-meeting-intimation",
    "title": "Board Meeting Intimation",
    "sourceUrl": "https://galacticocorp.com/board-meeting-intimation-5/",
    "blocks": [
      {
        "tag": "li",
        "text": "Code and Policies"
      },
      {
        "tag": "li",
        "text": "Corporate Governance"
      },
      {
        "tag": "li",
        "text": "Investor Relations"
      },
      {
        "tag": "li",
        "text": "Annual Reports"
      },
      {
        "tag": "li",
        "text": "Shareholding Pattern"
      },
      {
        "tag": "li",
        "text": "Prospectus"
      },
      {
        "tag": "li",
        "text": "Code and Policies"
      },
      {
        "tag": "li",
        "text": "Corporate Governance"
      },
      {
        "tag": "li",
        "text": "Investor Relations"
      },
      {
        "tag": "li",
        "text": "Annual Reports"
      },
      {
        "tag": "li",
        "text": "Shareholding Pattern"
      },
      {
        "tag": "li",
        "text": "Prospectus"
      },
      {
        "tag": "h1",
        "text": "Annual Reports_Financial Year 2025-2026"
      },
      {
        "tag": "h2",
        "text": "Notice of AGM and Annual Report_2025-26"
      },
      {
        "tag": "h2",
        "text": "Corrigendum to Notice of AGM_2025-26"
      },
      {
        "tag": "h2",
        "text": "Audit Report Seven Hills Beverages Limited F.Y.2025-26"
      },
      {
        "tag": "h2",
        "text": "IFPL - Audit Report 25-26"
      },
      {
        "tag": "h2",
        "text": "Audit Report PPC F.Y.2025-26"
      },
      {
        "tag": "h1",
        "text": "Board Meeting Intimation_March_2025"
      },
      {
        "tag": "h2",
        "text": "Board Meeting Intimation_March_2025.pdf"
      },
      {
        "tag": "h1",
        "text": "Board Meeting Intimation_June_2025"
      },
      {
        "tag": "h2",
        "text": "Board Meeting Intimation_June_2025.pdf"
      },
      {
        "tag": "h1",
        "text": "Board_Meeting_Intimation_September_2025"
      },
      {
        "tag": "h2",
        "text": "Board_Meeting_Intimation_September_2025.pdf"
      },
      {
        "tag": "h1",
        "text": "Board_Meeting_Intimation_December_2025"
      },
      {
        "tag": "h2",
        "text": "Board_Meeting_Intimation_December_2025.pdf"
      },
      {
        "tag": "h1",
        "text": "Board Meeting Intimation_March_2026"
      },
      {
        "tag": "h2",
        "text": "Board Meeting Intimation_March_2026.pdf"
      },
      {
        "tag": "h1",
        "text": "Board_Meeting_Intimation_June_2026"
      },
      {
        "tag": "h2",
        "text": "Board_Meeting_Intimation_June_2026.pdf"
      },
      {
        "tag": "h1",
        "text": "Board_Meeting_Intimation_September_2026"
      },
      {
        "tag": "h2",
        "text": "Board_Meeting_Intimation_September_2026.pdf"
      },
      {
        "tag": "h1",
        "text": "Board_Meeting_Intimation_Gcsl_3009_2026"
      },
      {
        "tag": "h2",
        "text": "Board_Meeting_Intimation_Gcsl_3009_2026.pdf"
      },
      {
        "tag": "h1",
        "text": "SHBL"
      },
      {
        "tag": "h2",
        "text": "SHBL Finanical Statements 2021-2022"
      },
      {
        "tag": "h1",
        "text": "GCSL"
      },
      {
        "tag": "h2",
        "text": "GCSL Annual Report F.Y. 2021-2022"
      },
      {
        "tag": "h1",
        "text": "IFPL (SUBSIDIARY)"
      },
      {
        "tag": "h2",
        "text": "Instant Finserve Private Limited F.Y. 2021-2022"
      },
      {
        "tag": "h1",
        "text": "PPCPL (STEP DOWN SUBSIDIARY)"
      },
      {
        "tag": "h2",
        "text": "Palwe Pest Control Private Limited F.Y. 2021-2022"
      },
      {
        "tag": "h2",
        "text": "GCSL Annual Report F.Y. 2020-2021"
      },
      {
        "tag": "h1",
        "text": "IFPL (SUBSIDIARY)"
      },
      {
        "tag": "h2",
        "text": "Instant Finserve Private Limited F.Y. 2020-2021"
      },
      {
        "tag": "h1",
        "text": "SHBL (SUBSIDIARY)"
      },
      {
        "tag": "h2",
        "text": "Seven Hills Beverages Limited F.Y. 2020-2021"
      },
      {
        "tag": "h1",
        "text": "PPCPL (STEP DOWN SUBSIDIARY)"
      },
      {
        "tag": "h2",
        "text": "Palwe Pest Control Private Limited F.Y. 2020-2021"
      },
      {
        "tag": "h2",
        "text": "GCSL Annual Report F.Y. 2019-2020"
      },
      {
        "tag": "h1",
        "text": "IFPL (SUBSIDIARY)"
      },
      {
        "tag": "h2",
        "text": "Instant Finserve private Limited F.Y. 2019-2020"
      },
      {
        "tag": "h1",
        "text": "SHBL (SUBSIDIARY)"
      },
      {
        "tag": "h2",
        "text": "Seven Hills Beverages Limited F.Y. 2019-2020"
      },
      {
        "tag": "h1",
        "text": "PPCPL (STEP DOWN SUBSIDIARY)"
      },
      {
        "tag": "h2",
        "text": "Palwe Pest Control Private Limited F.Y. 2019-2020"
      },
      {
        "tag": "li",
        "text": "Careers"
      },
      {
        "tag": "li",
        "text": "Home"
      },
      {
        "tag": "li",
        "text": "About Us"
      },
      {
        "tag": "li",
        "text": "Services"
      },
      {
        "tag": "li",
        "text": "Contact"
      },
      {
        "tag": "li",
        "text": "&rarr;"
      },
      {
        "tag": "li",
        "text": "BSE Custom Four"
      }
    ],
    "docs": [
      {
        "label": "Notice of AGM and Annual Report_2025-26",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/08/Notice-of-AGM-and-Annual-Report_2025-26.pdf"
      },
      {
        "label": "Corrigendum to Notice of AGM_2025-26",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/09/Corrigendum.pdf"
      },
      {
        "label": "Audit Report Seven Hills Beverages Limited F.Y.2025-26",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/10/Audit-Report-Seven-Hills-Beverages-Limited-F.Y.2025-26.pdf"
      },
      {
        "label": "IFPL - Audit Report 25-26",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/10/IFPL-Audit-Report-25-26.pdf"
      },
      {
        "label": "Audit Report PPC F.Y.2025-26",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/10/Audit-Report-PPC-F.Y.2025-26.pdf"
      },
      {
        "label": "Board Meeting Intimation_March_2025.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/11/Board-Meeting-Intimation_March_2025.pdf"
      },
      {
        "label": "Board Meeting Intimation_June_2025.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/11/Board-Meeting-Intimation_June_2025.pdf"
      },
      {
        "label": "Board_Meeting_Intimation_September_2025.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/11/Board_Meeting_Intimation_September_2025.pdf"
      },
      {
        "label": "Board_Meeting_Intimation_December_2025.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/11/Board_Meeting_Intimation_December_2025.pdf"
      },
      {
        "label": "Board Meeting Intimation_March_2026.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/11/Board-Meeting-Intimation_March_2026.pdf"
      },
      {
        "label": "Board_Meeting_Intimation_June_2026.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/11/Board_Meeting_Intimation_June_2026.pdf"
      },
      {
        "label": "Board_Meeting_Intimation_September_2026.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/11/Board_Meeting_Intimation_September_2026.pdf"
      },
      {
        "label": "Board_Meeting_Intimation_Gcsl_3009_2026.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/11/Board_Meeting_Intimation_Gcsl_3009_2026.pdf"
      },
      {
        "label": "SHBL Finanical Statements 2021-2022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/SHBL-Finanical-Statements-2021-2022.pdf"
      },
      {
        "label": "GCSL Annual Report F.Y. 2021-2022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/3.-GCSL-Annual-Report-2021-22.pdf"
      },
      {
        "label": "Instant Finserve Private Limited F.Y. 2021-2022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/IFPL-Financial-Statements-2021-2022_c-1.pdf"
      },
      {
        "label": "Palwe Pest Control Private Limited F.Y. 2021-2022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/PPCPL-Financial-Statements-2021-2022_c.pdf"
      },
      {
        "label": "GCSL Annual Report F.Y. 2020-2021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/2.-GCSL-Annual-Report-2020-21.pdf"
      },
      {
        "label": "Instant Finserve Private Limited F.Y. 2020-2021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/IFPL-Financial-Statements-2020-2021_c.pdf"
      },
      {
        "label": "Seven Hills Beverages Limited F.Y. 2020-2021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/SHPL-Financial-Statements-2020-2021_compressed.pdf"
      },
      {
        "label": "Palwe Pest Control Private Limited F.Y. 2020-2021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/PPCPL-Financial-Statements-2020-2021_c.pdf"
      },
      {
        "label": "GCSL Annual Report F.Y. 2019-2020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/1.-GCSL-Annual-Report-2019-20.pdf"
      },
      {
        "label": "Instant Finserve private Limited F.Y. 2019-2020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/IFPL-Financial-Statements-2019-2020_c.pdf"
      },
      {
        "label": "Seven Hills Beverages Limited F.Y. 2019-2020",
        "url": "https://galacticocorp.com/wp-content/uploads/2021/06/Seven-Hills-Beverages-Ltd.-FY-2019-20.pdf"
      },
      {
        "label": "Palwe Pest Control Private Limited F.Y. 2019-2020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/PPCPL-Financial-Statements-2019-2020_c.pdf"
      }
    ]
  },
  "board-meeting-outcome": {
    "slug": "board-meeting-outcome",
    "title": "Board Meeting Outcome",
    "sourceUrl": "https://galacticocorp.com/board-meeting-outcome-2/",
    "blocks": [
      {
        "tag": "li",
        "text": "Code and Policies"
      },
      {
        "tag": "li",
        "text": "Corporate Governance"
      },
      {
        "tag": "li",
        "text": "Investor Relations"
      },
      {
        "tag": "li",
        "text": "Annual Reports"
      },
      {
        "tag": "li",
        "text": "Shareholding Pattern"
      },
      {
        "tag": "li",
        "text": "Prospectus"
      },
      {
        "tag": "li",
        "text": "Code and Policies"
      },
      {
        "tag": "li",
        "text": "Corporate Governance"
      },
      {
        "tag": "li",
        "text": "Investor Relations"
      },
      {
        "tag": "li",
        "text": "Annual Reports"
      },
      {
        "tag": "li",
        "text": "Shareholding Pattern"
      },
      {
        "tag": "li",
        "text": "Prospectus"
      },
      {
        "tag": "h1",
        "text": "Annual Reports_Financial Year 2025-2026"
      },
      {
        "tag": "h2",
        "text": "Notice of AGM and Annual Report_2025-26"
      },
      {
        "tag": "h2",
        "text": "Corrigendum to Notice of AGM_2025-26"
      },
      {
        "tag": "h2",
        "text": "Audit Report Seven Hills Beverages Limited F.Y.2025-26"
      },
      {
        "tag": "h2",
        "text": "IFPL - Audit Report 25-26"
      },
      {
        "tag": "h2",
        "text": "Audit Report PPC F.Y.2025-26"
      },
      {
        "tag": "h1",
        "text": "Outcome of Board Meeting_March_2025"
      },
      {
        "tag": "h2",
        "text": "Outcome of Board Meeting_March_2025.pdf"
      },
      {
        "tag": "h1",
        "text": "Outcome of Board Meeting_June_2025"
      },
      {
        "tag": "h2",
        "text": "Outcome of Board Meeting_June_2025.pdf"
      },
      {
        "tag": "h1",
        "text": "Outcome of Board Meeting_September_2025"
      },
      {
        "tag": "h2",
        "text": "Outcome of Board Meeting_September_2025.pdf"
      },
      {
        "tag": "h1",
        "text": "Outcome of Board Meeting_December_2025"
      },
      {
        "tag": "h2",
        "text": "Outcome of Board Meeting_December_2025.pdf"
      },
      {
        "tag": "h1",
        "text": "Outcome of Board Meeting_March_2026"
      },
      {
        "tag": "h2",
        "text": "Outcome of Board Meeting_March_2026.pdf"
      },
      {
        "tag": "h1",
        "text": "Outcome of Board Meeting_June_2026"
      },
      {
        "tag": "h2",
        "text": "Outcome of Board Meeting_June_2026.pdf"
      },
      {
        "tag": "h1",
        "text": "Outcome of Board Meeting_14-11-2026"
      },
      {
        "tag": "h2",
        "text": "Outcome of Board Meeting_14-11-2026.pdf"
      },
      {
        "tag": "h1",
        "text": "SHBL"
      },
      {
        "tag": "h2",
        "text": "SHBL Finanical Statements 2021-2022"
      },
      {
        "tag": "h1",
        "text": "GCSL"
      },
      {
        "tag": "h2",
        "text": "GCSL Annual Report F.Y. 2021-2022"
      },
      {
        "tag": "h1",
        "text": "IFPL (SUBSIDIARY)"
      },
      {
        "tag": "h2",
        "text": "Instant Finserve Private Limited F.Y. 2021-2022"
      },
      {
        "tag": "h1",
        "text": "PPCPL (STEP DOWN SUBSIDIARY)"
      },
      {
        "tag": "h2",
        "text": "Palwe Pest Control Private Limited F.Y. 2021-2022"
      },
      {
        "tag": "h2",
        "text": "GCSL Annual Report F.Y. 2020-2021"
      },
      {
        "tag": "h1",
        "text": "IFPL (SUBSIDIARY)"
      },
      {
        "tag": "h2",
        "text": "Instant Finserve Private Limited F.Y. 2020-2021"
      },
      {
        "tag": "h1",
        "text": "SHBL (SUBSIDIARY)"
      },
      {
        "tag": "h2",
        "text": "Seven Hills Beverages Limited F.Y. 2020-2021"
      },
      {
        "tag": "h1",
        "text": "PPCPL (STEP DOWN SUBSIDIARY)"
      },
      {
        "tag": "h2",
        "text": "Palwe Pest Control Private Limited F.Y. 2020-2021"
      },
      {
        "tag": "h2",
        "text": "GCSL Annual Report F.Y. 2019-2020"
      },
      {
        "tag": "h1",
        "text": "IFPL (SUBSIDIARY)"
      },
      {
        "tag": "h2",
        "text": "Instant Finserve private Limited F.Y. 2019-2020"
      },
      {
        "tag": "h1",
        "text": "SHBL (SUBSIDIARY)"
      },
      {
        "tag": "h2",
        "text": "Seven Hills Beverages Limited F.Y. 2019-2020"
      },
      {
        "tag": "h1",
        "text": "PPCPL (STEP DOWN SUBSIDIARY)"
      },
      {
        "tag": "h2",
        "text": "Palwe Pest Control Private Limited F.Y. 2019-2020"
      },
      {
        "tag": "li",
        "text": "Careers"
      },
      {
        "tag": "li",
        "text": "Home"
      },
      {
        "tag": "li",
        "text": "About Us"
      },
      {
        "tag": "li",
        "text": "Services"
      },
      {
        "tag": "li",
        "text": "Contact"
      },
      {
        "tag": "li",
        "text": "&rarr;"
      },
      {
        "tag": "li",
        "text": "BSE Custom Four"
      }
    ],
    "docs": [
      {
        "label": "Notice of AGM and Annual Report_2025-26",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/08/Notice-of-AGM-and-Annual-Report_2025-26.pdf"
      },
      {
        "label": "Corrigendum to Notice of AGM_2025-26",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/09/Corrigendum.pdf"
      },
      {
        "label": "Audit Report Seven Hills Beverages Limited F.Y.2025-26",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/10/Audit-Report-Seven-Hills-Beverages-Limited-F.Y.2025-26.pdf"
      },
      {
        "label": "IFPL - Audit Report 25-26",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/10/IFPL-Audit-Report-25-26.pdf"
      },
      {
        "label": "Audit Report PPC F.Y.2025-26",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/10/Audit-Report-PPC-F.Y.2025-26.pdf"
      },
      {
        "label": "Outcome of Board Meeting_March_2025.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/11/Outcome-of-Board-Meeting_March_2025.pdf"
      },
      {
        "label": "Outcome of Board Meeting_June_2025.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/11/Outcome-of-Board-Meeting_June_2025.pdf"
      },
      {
        "label": "Outcome of Board Meeting_September_2025.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/11/Outcome-of-Board-Meeting_September_2025.pdf"
      },
      {
        "label": "Outcome of Board Meeting_December_2025.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/11/Outcome-of-Board-Meeting_December_2025.pdf"
      },
      {
        "label": "Outcome of Board Meeting_March_2026.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/11/Outcome-of-Board-Meeting_March_2026.pdf"
      },
      {
        "label": "Outcome of Board Meeting_June_2026.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/11/Outcome-of-Board-Meeting_June_2026.pdf"
      },
      {
        "label": "Outcome of Board Meeting_14-11-2026.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/11/Outcome-of-Board-Meeting_14112026.pdf"
      },
      {
        "label": "SHBL Finanical Statements 2021-2022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/09/SHBL-Finanical-Statements-2021-2022.pdf"
      },
      {
        "label": "GCSL Annual Report F.Y. 2021-2022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/3.-GCSL-Annual-Report-2021-22.pdf"
      },
      {
        "label": "Instant Finserve Private Limited F.Y. 2021-2022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/IFPL-Financial-Statements-2021-2022_c-1.pdf"
      },
      {
        "label": "Palwe Pest Control Private Limited F.Y. 2021-2022",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/PPCPL-Financial-Statements-2021-2022_c.pdf"
      },
      {
        "label": "GCSL Annual Report F.Y. 2020-2021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/2.-GCSL-Annual-Report-2020-21.pdf"
      },
      {
        "label": "Instant Finserve Private Limited F.Y. 2020-2021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/IFPL-Financial-Statements-2020-2021_c.pdf"
      },
      {
        "label": "Seven Hills Beverages Limited F.Y. 2020-2021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/SHPL-Financial-Statements-2020-2021_compressed.pdf"
      },
      {
        "label": "Palwe Pest Control Private Limited F.Y. 2020-2021",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/PPCPL-Financial-Statements-2020-2021_c.pdf"
      },
      {
        "label": "GCSL Annual Report F.Y. 2019-2020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/1.-GCSL-Annual-Report-2019-20.pdf"
      },
      {
        "label": "Instant Finserve private Limited F.Y. 2019-2020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/IFPL-Financial-Statements-2019-2020_c.pdf"
      },
      {
        "label": "Seven Hills Beverages Limited F.Y. 2019-2020",
        "url": "https://galacticocorp.com/wp-content/uploads/2021/06/Seven-Hills-Beverages-Ltd.-FY-2019-20.pdf"
      },
      {
        "label": "Palwe Pest Control Private Limited F.Y. 2019-2020",
        "url": "https://galacticocorp.com/wp-content/uploads/2023/02/PPCPL-Financial-Statements-2019-2020_c.pdf"
      }
    ]
  },
  "secretarial-reports": {
    "slug": "secretarial-reports",
    "title": "Secretarial Reports",
    "sourceUrl": "https://galacticocorp.com/secretarial-reports/",
    "blocks": [
      {
        "tag": "h1",
        "text": "Secretarial Reports"
      },
      {
        "tag": "h3",
        "text": "ASCR_GCSL_2025-26"
      },
      {
        "tag": "h3",
        "text": "ASCR_GCSL_2023-24"
      },
      {
        "tag": "h3",
        "text": "ASCR_GCSL_2024-25"
      },
      {
        "tag": "li",
        "text": "Careers"
      },
      {
        "tag": "li",
        "text": "Home"
      },
      {
        "tag": "li",
        "text": "About Us"
      },
      {
        "tag": "li",
        "text": "Services"
      },
      {
        "tag": "li",
        "text": "Contact"
      },
      {
        "tag": "li",
        "text": "&rarr;"
      },
      {
        "tag": "li",
        "text": "BSE Custom Four"
      }
    ],
    "docs": [
      {
        "label": "ASCR_GCSL_2025-26.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/11/ASCR_GCSL_2025-26.pdf"
      },
      {
        "label": "ASCR_GCSL_2023-24.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/11/ASCR_GCSL_2023-24.pdf"
      },
      {
        "label": "ASCR_GCSL_2024-25.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/11/ASCR_GCSL_2024-25.pdf"
      }
    ]
  },
  "annual-return": {
    "slug": "annual-return",
    "title": "Annual Return",
    "sourceUrl": "https://galacticocorp.com/annual-return/",
    "blocks": [
      {
        "tag": "h1",
        "text": "Annual Return"
      },
      {
        "tag": "h3",
        "text": "Notice of AGM and Annual Report_2025-26"
      },
      {
        "tag": "h3",
        "text": "Form_MGT_7_GCSL_2024-25"
      },
      {
        "tag": "li",
        "text": "Careers"
      },
      {
        "tag": "li",
        "text": "Home"
      },
      {
        "tag": "li",
        "text": "About Us"
      },
      {
        "tag": "li",
        "text": "Services"
      },
      {
        "tag": "li",
        "text": "Contact"
      },
      {
        "tag": "li",
        "text": "&rarr;"
      },
      {
        "tag": "li",
        "text": "BSE Custom Four"
      }
    ],
    "docs": [
      {
        "label": "Notice-of-AGM-and-Annual-Report_2025-26.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/11/Notice-of-AGM-and-Annual-Report_2025-26.pdf"
      },
      {
        "label": "Form_MGT_7_GCSL_2024-25.pdf",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/11/Form_MGT_7_GCSL_2024-25.pdf"
      }
    ]
  },
  "corporate-services": {
    "slug": "corporate-services",
    "title": "Corporate Services",
    "sourceUrl": "https://galacticocorp.com/corporate-services/",
    "blocks": [
      {
        "tag": "h2",
        "text": "Reconciliation"
      }
    ],
    "docs": [
      {
        "label": "Reconciliation",
        "url": "https://galacticocorp.com/wp-content/uploads/2026/05/Reconciliation_30092025-1.pdf"
      }
    ]
  },
  "preferential-issue": {
    "slug": "preferential-issue",
    "title": "Preferential Issue",
    "sourceUrl": "https://galacticocorp.com/preferential-issue/",
    "blocks": [],
    "docs": []
  }
};
