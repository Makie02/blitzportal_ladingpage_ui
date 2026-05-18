const features = [
  {
    title: 'Create Marketing',
    desc: 'Submit PWP, SRF, and SKU requests with complete details, attachments, and standardized forms.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="5" width="14" height="2" rx="1" fill="#29ABE2"/>
        <rect x="3" y="9.5" width="10" height="2" rx="1" fill="#A8E6F0"/>
        <rect x="3" y="14" width="7" height="2" rx="1" fill="#A8E6F0"/>
        <circle cx="19" cy="18" r="3.5" fill="#29ABE2"/>
        <rect x="18.25" y="16.25" width="1.5" height="3.5" rx="0.75" fill="white"/>
        <rect x="17.25" y="17.25" width="3.5" height="1.5" rx="0.75" fill="white"/>
      </svg>
    ),
  },
  {
    title: 'Marketing Approvals',
    desc: 'Structured approval workflow with real-time notifications and full audit trail of all actions.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="4" width="18" height="14" rx="3" fill="#EAF4FB" stroke="#29ABE2" strokeWidth="1.5"/>
        <path d="M7 11.5l3 3 7-6" stroke="#29ABE2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="7" y="19" width="10" height="2" rx="1" fill="#A8E6F0"/>
      </svg>
    ),
  },
  {
    title: 'Claims (PWP / SRF / SKU)',
    desc: 'File and track claims by distributor, activity, category, and branch with full reference linkage.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="13" height="17" rx="2.5" fill="#EAF4FB" stroke="#29ABE2" strokeWidth="1.5"/>
        <rect x="6" y="7" width="7" height="1.5" rx="0.75" fill="#29ABE2"/>
        <rect x="6" y="10" width="5" height="1.5" rx="0.75" fill="#A8E6F0"/>
        <rect x="6" y="13" width="6" height="1.5" rx="0.75" fill="#A8E6F0"/>
        <circle cx="18" cy="17" r="4" fill="#29ABE2"/>
        <path d="M16 17h4M18 15v4" stroke="white" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: 'Records & Reports',
    desc: 'All transactions stored for easy retrieval, XLSX export, and data-driven analytics.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="3" width="12" height="16" rx="2.5" fill="#EAF4FB" stroke="#29ABE2" strokeWidth="1.5"/>
        <rect x="7" y="7" width="6" height="1.5" rx="0.75" fill="#29ABE2"/>
        <rect x="7" y="10" width="8" height="1.5" rx="0.75" fill="#A8E6F0"/>
        <rect x="7" y="13" width="5" height="1.5" rx="0.75" fill="#A8E6F0"/>
        <rect x="14" y="14" width="6" height="6" rx="2" fill="#29ABE2"/>
        <rect x="15.5" y="16" width="1" height="3" rx="0.5" fill="white"/>
        <rect x="17.5" y="15" width="1" height="4" rx="0.5" fill="white"/>
      </svg>
    ),
  },
  {
    title: 'Budget View',
    desc: 'Monitor marketing budget allocation and utilization per agent, distributor, and activity in real time.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="6" width="18" height="13" rx="3" fill="#EAF4FB" stroke="#29ABE2" strokeWidth="1.5"/>
        <rect x="3" y="9" width="18" height="2.5" fill="#29ABE2" fillOpacity="0.15"/>
        <rect x="6" y="13" width="3" height="3" rx="0.75" fill="#A8E6F0"/>
        <rect x="10.5" y="11.5" width="3" height="4.5" rx="0.75" fill="#29ABE2"/>
        <rect x="15" y="12.5" width="3" height="3.5" rx="0.75" fill="#3A7CA5"/>
      </svg>
    ),
  },
  {
    title: 'Addendum',
    desc: 'Cancel approved marketing to return budget — proper documentation without duplicate records.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M18 8H9a4 4 0 0 0 0 8h1" stroke="#29ABE2" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M7 11l-3 3 3 3" stroke="#29ABE2" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="17" cy="16" r="3.5" fill="#A8E6F0" stroke="#29ABE2" strokeWidth="1.2"/>
        <path d="M15.5 16h3M17 14.5v3" stroke="#29ABE2" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: 'Maintenance & References',
    desc: 'Manage distributors, activities, categories, positions, sales groups, and all system references.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="3" stroke="#29ABE2" strokeWidth="1.5" fill="#EAF4FB"/>
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
          stroke="#29ABE2" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: 'User Management',
    desc: 'Create and manage user accounts, assign roles, set approval hierarchies and access controls.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="9" cy="7" r="3" fill="#EAF4FB" stroke="#29ABE2" strokeWidth="1.5"/>
        <path d="M3 19c0-3.314 2.686-5 6-5s6 1.686 6 5" stroke="#29ABE2" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="18" cy="8" r="2" fill="#A8E6F0" stroke="#29ABE2" strokeWidth="1.2"/>
        <path d="M21 17c0-2.21-1.343-4-3-4" stroke="#29ABE2" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M16 11.5l1.5 1.5 3-3" stroke="#29ABE2" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: 'Dynamic Modules',
    desc: 'Configure and lock system modules per license — full control over feature availability per account.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="8" height="8" rx="2" fill="#EAF4FB" stroke="#29ABE2" strokeWidth="1.5"/>
        <rect x="13" y="3" width="8" height="8" rx="2" fill="#EAF4FB" stroke="#A8E6F0" strokeWidth="1.5"/>
        <rect x="3" y="13" width="8" height="8" rx="2" fill="#EAF4FB" stroke="#A8E6F0" strokeWidth="1.5"/>
        <rect x="13" y="13" width="8" height="8" rx="2" fill="#EAF4FB" stroke="#29ABE2" strokeWidth="1.5"/>
        <path d="M17 16.5v-1.8a1.2 1.2 0 0 0-2.4 0v1.8" stroke="#29ABE2" strokeWidth="1.2" strokeLinecap="round"/>
        <rect x="14" y="16.5" width="5" height="3" rx="0.75" fill="#29ABE2"/>
      </svg>
    ),
  },
  {
    title: 'Analytics Dashboard',
    desc: 'Consolidated view of marketing performance with summarized insights across all activities.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="15" rx="2.5" fill="#EAF4FB" stroke="#29ABE2" strokeWidth="1.5"/>
        <rect x="6" y="14" width="2.5" height="4" rx="1" fill="#29ABE2"/>
        <rect x="10.75" y="11" width="2.5" height="7" rx="1" fill="#3A7CA5"/>
        <rect x="15.5" y="8" width="2.5" height="10" rx="1" fill="#29ABE2"/>
        <path d="M6 11l5-4 5 2.5" stroke="#A8E6F0" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="6" cy="11" r="1.2" fill="#29ABE2"/>
        <circle cx="11" cy="7" r="1.2" fill="#29ABE2"/>
        <circle cx="16" cy="9.5" r="1.2" fill="#29ABE2"/>
      </svg>
    ),
  },
  {
    title: 'Calendar & Announcements',
    desc: 'Track activity schedules, deadlines, and company-wide announcements in one shared space.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="5" width="18" height="16" rx="2.5" fill="#EAF4FB" stroke="#29ABE2" strokeWidth="1.5"/>
        <rect x="3" y="9" width="18" height="2" fill="#29ABE2" fillOpacity="0.2"/>
        <rect x="7" y="3" width="2" height="4" rx="1" fill="#29ABE2"/>
        <rect x="15" y="3" width="2" height="4" rx="1" fill="#29ABE2"/>
        <rect x="6" y="13" width="3" height="3" rx="0.75" fill="#A8E6F0"/>
        <rect x="10.5" y="13" width="3" height="3" rx="0.75" fill="#29ABE2"/>
        <rect x="15" y="13" width="3" height="3" rx="0.75" fill="#A8E6F0"/>
      </svg>
    ),
  },
  {
    title: 'Manage Marketing',
    desc: 'Full overview of all submitted marketing activities — monitor status, agent, and budget in one table.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="4" width="18" height="16" rx="2.5" fill="#EAF4FB" stroke="#29ABE2" strokeWidth="1.5"/>
        <rect x="3" y="8" width="18" height="2" fill="#29ABE2" fillOpacity="0.2"/>
        <rect x="6" y="12" width="5" height="1.5" rx="0.75" fill="#29ABE2"/>
        <rect x="6" y="15" width="7" height="1.5" rx="0.75" fill="#A8E6F0"/>
        <rect x="14" y="11.5" width="5" height="2" rx="0.75" fill="#A8E6F0"/>
        <circle cx="16" cy="15.5" r="2" fill="#29ABE2"/>
        <path d="M15.2 15.5l.8.8 1.6-1.6" stroke="white" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

const Features = () => (
  <section id="features" className="bg-blitz-bg py-16 px-8">
    <p className="text-center text-xs font-semibold text-blitz-light tracking-widest uppercase mb-2">
      What's inside
    </p>
    <h2 className="font-heading text-2xl font-semibold text-center text-gray-800 mb-1">
      Everything you need
    </h2>
    <p className="text-center text-sm text-gray-500 mb-10">
      All core BLITZ Portal features in one system
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
      {features.map((f, i) => (
        <div
          key={i}
          className="bg-white border border-blitz-border rounded-2xl p-5 hover:border-blitz-light hover:-translate-y-1 hover:shadow-lg transition-all duration-200 cursor-default group relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blitz-light to-blitz-accent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
          <div className="w-11 h-11 rounded-xl bg-blitz-bg border border-blitz-border flex items-center justify-center mb-3">
            {f.icon}
          </div>
          <h3 className="font-heading font-semibold text-sm text-gray-800 mb-1">{f.title}</h3>
          <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Features;