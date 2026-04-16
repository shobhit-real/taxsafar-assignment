import React from "react";

export const Icon = ({ path, className = "w-6 h-6", size = 24 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox={`0 0 24 24`}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {path}
  </svg>
);

export const Icons = {
  Search: (props) => <Icon {...props} path={<><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></>} />,
  ChevronRight: (props) => <Icon {...props} path={<path d="m9 18 6-6-6-6"/>} />,
  Phone: (props) => <Icon {...props} path={<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>} />,
  Mail: (props) => <Icon {...props} path={<><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></>} />,
  Instagram: (props) => <Icon {...props} path={<><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></>} />,
  Linkedin: (props) => <Icon {...props} path={<><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></>} />,
  Facebook: (props) => <Icon {...props} path={<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>} />,
  Twitter: (props) => <Icon {...props} path={<path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>} />,
  Menu: (props) => <Icon {...props} path={<><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></>} />,
  X: (props) => <Icon {...props} path={<><path d="M18 6 6 18"/><path d="m6 6 12 12"/></>} />,
  ArrowRight: (props) => <Icon {...props} path={<><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>} />,
  CheckCircle2: (props) => <Icon {...props} path={<><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></>} />,
  FileText: (props) => <Icon {...props} path={<><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></>} />,
  ShieldCheck: (props) => <Icon {...props} path={<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>} />,
  Zap: (props) => <Icon {...props} path={<path d="m13 2-9 11h7v9l9-11h-7z"/>} />,
  Star: (props) => <Icon {...props} path={<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a.53.53 0 0 0 .4.288l5.165.752a.53.53 0 0 1 .3.903l-3.738 3.642a.53.53 0 0 0-.154.47l.882 5.144a.53.53 0 0 1-.771.56l-4.618-2.427a.53.53 0 0 0-.494 0l-4.618 2.427a.53.53 0 0 1-.771-.56l.882-5.144a.53.53 0 0 0-.154-.47L2.951 8.917a.53.53 0 0 1 .3-.903l5.165-.752a.53.53 0 0 0 .4-.288z"/>} />,
  Users: (props) => <Icon {...props} path={<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>} />,
  Award: (props) => <Icon {...props} path={<><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></>} />,
};

export const services = [
  {
    id: "return-filing",
    title: "Return Filing",
    description: "GST, Income Tax, TDS, FSSAI & more. Hassle-free filing by experts.",
    icon: <Icons.FileText className="w-6 h-6" />,
    tags: ["GST", "Income Tax", "TDS"],
  },
  {
    id: "assessment-notice",
    title: "Assessment & Notice",
    description: "Expert resolution for Income Tax & GST notices and assessments.",
    icon: <Icons.ShieldCheck className="w-6 h-6" />,
    tags: ["Notices", "Customs", "Professional Tax"],
  },
  {
    id: "registrations",
    title: "Registrations",
    description: "Company incorporation, Trademark, MSME, and full compliance support.",
    icon: <Icons.CheckCircle2 className="w-6 h-6" />,
    tags: ["LLP", "GST Registration", "Trademark"],
  },
  {
    id: "virtual-office",
    title: "Virtual Office Facilities",
    description: "Expand your business without physical space! Get a professional address for GST registration and legal purposes in top metro cities.",
    icon: <Icons.Users className="w-6 h-6" />,
    tags: ["GST Address", "Business Address", "MCA"],
  },
  {
    id: "accounting",
    title: "Virtual Accounting & Bookkeeping",
    description: "Whether you're a freelancer, startup, or SME, our cloud-based bookkeeping services keep your financials organized and compliant.",
    icon: <Icons.Zap className="w-6 h-6" />,
    tags: ["Bookkeeping", "GST Reports", "P&L Preparation"],
  },
  {
    id: "loans",
    title: "Loan Assistance & Documentation",
    description: "We provide expert guidance and complete documentation support for individuals and businesses looking for loans.",
    icon: <Icons.ArrowRight className="w-6 h-6" />,
    tags: ["Business Loans", "MSME Loans", "Mudra"],
  },
  {
    id: "consultancy",
    title: "Consultancy & Compliances",
    description: "Stay worry-free about ROC filings, tax compliance, and audits. Our experts handle returns and reports so you focus on growth.",
    icon: <Icons.Users className="w-6 h-6" />,
    tags: ["ROC Filings", "Tax Compliance", "Labor Law"],
  },
  {
    id: "financial-planning",
    title: "Financial Planning & Investment Advisory",
    description: "Secure your future with expert-driven financial planning, customized investment plans, and tax-saving strategies.",
    icon: <Icons.Award className="w-6 h-6" />,
    tags: ["Mutual Funds", "SIP Advisory", "Wealth Management"],
  },
];

export const servicesConfig = {
  "assessment-notice": {
    title: "Assessment & Notice Resolution",
    description: "Dealing with tax notices can be stressful. Our team of tax professionals and CAs manage the entire process for you—from drafting replies to appearing before authorities.",
    steps: [
      { num: "01", title: "Submit Notice", desc: "Upload the notice you received from Income Tax or GST department." },
      { num: "02", title: "Expert Analysis", desc: "Our CAs review the grounds of the notice and prepare a strategy." },
      { num: "03", title: "Draft Response", desc: "We draft a professional, legal response referencing relevant case laws." },
      { num: "04", title: "Resolution", desc: "We represent you and ensure the assessment is closed favorably." }
    ],
    mainSection: {
      title: "Comprehensive Notice Management",
      desc: "Stay ahead of legal complexities with our end-to-end resolution services.",
      list: [
        "Income Tax Scrutiny Assessments",
        "GST Audit & Notice Responses",
        "Rectification of Tax Credits",
        "Appeals & Litigation Support"
      ],
      btnText: "Talk to an Expert"
    }
  },
  "registrations": {
    title: "Company & Business Registrations",
    description: "Start your business with confidence. We handle all types of registrations from PVT LTD companies to Trademarks and GST licenses.",
    steps: [
      { num: "01", title: "Select Service", desc: "Choose the type of registration or license you need." },
      { num: "02", title: "Documentation", desc: "Upload ID proofs and address proofs on our portal." },
      { num: "03", title: "Verification", desc: "Our team verifies and files the application with govt portals." },
      { num: "04", title: "Certificate", desc: "Receive your registration certificate digitally." }
    ],
    mainSection: {
      title: "All Registrations Under One Roof",
      desc: "Fast-track your business setup with our specialized registration unit.",
      list: [
        "Private Limited Incorporations",
        "GST & MSME (Udyam) Registration",
        "Trademark & Brand Registration",
        "Shop & Establishment (Gumasta)"
      ],
      btnText: "Start Registration"
    }
  },
  "consultancy": {
    title: "Consultancy & Compliances",
    description: "Stay worry-free about ROC filings, tax compliance, audits, and financial advisory. Our professional team handles everything from returns to reports, so you focus on business growth.",
    steps: [
      { num: "01", title: "Book Consultation", desc: "Select your service area & speak with our expert advisors." },
      { num: "02", title: "Submit Requirements", desc: "Share your business details & compliance scope via portal or mail." },
      { num: "03", title: "Get Compliance Calendar", desc: "We prepare & manage your monthly/quarterly/yearly compliance schedule." },
      { num: "04", title: "Execution & Filing", desc: "We ensure timely filings, expert reports & on-call advisory support." }
    ],
    mainSection: {
      title: "Your Trusted Partner for Ongoing Business Compliance",
      desc: "Stay worry-free about ROC filings, tax compliance, audits, and financial advisory. Our professional team handles everything from returns to reports, so you focus on business growth.",
      list: [
        "Accounting & Bookkeeping Services",
        "Monthly/Quarterly GST Return Filing",
        "TDS Return Filing & Payment Compliance",
        "Income Tax Computation & Advance Tax Support",
        "ROC Filings - AOC-4, MGT-7, DIR KYC etc.",
        "Statutory Audit & Internal Compliance Audits",
        "Business Valuation & Financial Reporting",
        "Advisory for Investments, Loans & Fundraising",
        "MSME, PF, ESI & Labour Law Compliances"
      ],
      btnText: "Talk to Our Advisor"
    }
  },
  "virtual-office": {
    title: "Virtual Office Facilities",
    description: "Expand your business without physical space! Get a professional address for GST registration, business communication, and legal purposes in top metro cities of India.",
    steps: [
      { num: "01", title: "Select City & Package", desc: "Choose from major Indian cities and flexible virtual office plans." },
      { num: "02", title: "Upload KYC & Business Proof", desc: "Provide basic business documents and identity proof for verification." },
      { num: "03", title: "Get Virtual Office Setup", desc: "We register your business at a premium location with valid documents." },
      { num: "04", title: "Use it for GST, Mailing & Legal", desc: "Start using your virtual address for GST registration, mail handling & ROC filings." }
    ],
    mainSection: {
      title: "Premium Virtual Office Plans Across India",
      desc: "Expand your business without physical space! Get a professional address for GST registration, business communication, and legal purposes in top metro cities of India.",
      list: [
        "Available in: Delhi NCR, Mumbai, Bangalore, Hyderabad, Chennai, Pune, Kolkata, Ahmedabad, Jaipur, Chandigarh",
        "Address Proof (NoC, Agreement, Utility Bill)",
        "For GST, MCA & Bank Compliance",
        "Courier & Mail Handling Facility",
        "Document Scanning & Email Alerts",
        "Reception & Call Answering (Optional)"
      ],
      btnText: "Get Virtual Office Now"
    }
  },
  "accounting": {
    title: "Virtual Accounting & Bookkeeping",
    description: "Whether you're a freelancer, startup, or SME, our cloud-based bookkeeping services keep your financials organized, compliant, and decision-ready — all without an in-house accountant.",
    steps: [
      { num: "01", title: "Choose a Plan", desc: "Select the right accounting package based on your business type & volume." },
      { num: "02", title: "Upload Invoices", desc: "Submit purchase, sales, and expense data through your dashboard or email." },
      { num: "03", title: "Get Reports", desc: "Access P&L, balance sheets, GST reports, and TDS summaries monthly." },
      { num: "04", title: "Stay Compliant", desc: "We align your accounts with GST, ITR, and ROC filings, avoiding late fees." }
    ],
    mainSection: {
      title: "Complete Virtual Accounting for Businesses",
      desc: "Whether you're a freelancer, startup, or SME, our cloud-based bookkeeping services keep your financials organized, compliant, and decision-ready — all without an in-house accountant.",
      list: [
        "Day-to-day Bookkeeping in Tally, Zoho, QuickBooks, etc.",
        "Monthly GST Reports & Tax Computations",
        "TDS Deduction & Payment Support",
        "Cash Flow and Expense Tracking Reports",
        "Year-End P&L and Balance Sheet Preparation",
        "Bank Reconciliation & MIS Reports",
        "Data storage in secure cloud folder",
        "On-demand CA/Accountant Consultation"
      ],
      btnText: "Start Your Virtual Accounting"
    }
  },
  "loans": {
    title: "Loan Assistance & Documentation",
    description: "We provide expert guidance and complete documentation support for individuals and businesses looking for loans. Be it personal, business, home, education, or machinery loans, we ensure proper financial planning, document readiness, and lender coordination to improve your chances of approval.",
    steps: [
      { num: "01", title: "Share Your Requirement", desc: "Tell us about your loan needs (personal, business, home, etc.)" },
      { num: "02", title: "Document Preparation", desc: "We assist in preparing required documents (ITR, financials, ID, etc.)" },
      { num: "03", title: "Lender Matching", desc: "We connect you with trusted banks & NBFCs that suit your eligibility." },
      { num: "04", title: "Get Sanction & Disbursement", desc: "End-to-end support until you receive the loan amount in your account." }
    ],
    mainSection: {
      title: "Loan Assistance & Documentation",
      desc: "We provide expert guidance and complete documentation support for individuals and businesses looking for loans. Be it personal, business, home, education, or machinery loans, we ensure proper financial planning, document readiness, and lender coordination to improve your chances of approval.",
      list: [
        "Business Loans",
        "MSME Loans",
        "Personal Loans",
        "Home Loans",
        "Education Loans",
        "Machinery & Equipment Loans",
        "Working Capital Finance",
        "Overdraft (OD) & Cash Credit (CC)",
        "Startup & Government Scheme Loans (Mudra, PMEGP, etc.)"
      ],
      btnText: "Request Loan Assistance"
    }
  },
  "financial-planning": {
    title: "Financial Planning & Investment Advisory",
    description: "Secure your future with expert-driven financial planning. Whether you're a salaried professional, business owner, or investor, we help you define your goals and create a customized investment and tax-saving plan. Our advisors support with wealth creation, retirement planning, education funding, and more.",
    steps: [
      { num: "01", title: "Schedule Consultation", desc: "Book a session with our certified financial planners online or offline." },
      { num: "02", title: "Share Financial Goals", desc: "We analyze your income, expenses, risk appetite & investment objectives." },
      { num: "03", title: "Get Personalized Plan", desc: "Receive a custom financial roadmap with tax-saving strategies & investment options." },
      { num: "04", title: "Track & Review", desc: "Ongoing monitoring and annual review to adjust as your life or income changes." }
    ],
    mainSection: {
      title: "Financial Planning & Investment Advisory",
      desc: "Secure your future with expert-driven financial planning. Whether you're a salaried professional, business owner, or investor, we help you define your goals and create a customized investment and tax-saving plan. Our advisors support with wealth creation, retirement planning, education funding, and more.",
      list: [
        "Personal Finance Planning",
        "Mutual Fund & SIP Advisory",
        "Tax-saving Investments (ELSS, PPF, NPS)",
        "Retirement & Pension Planning",
        "Term & Health Insurance Advisory",
        "Child Education & Marriage Planning",
        "Goal-based Wealth Management"
      ],
      btnText: "Book a Free Consultation"
    }
  }
};
