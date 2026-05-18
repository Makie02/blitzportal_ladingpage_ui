// 📁 src/components/ProductPreview.jsx

// =====================================================
// 🖼️ IMAGE IMPORTS — lagay sa src/Image/ folder mo
// Palitan ng tamang filenames ng iyong screenshots
// =====================================================
import imgRecords  from '../Image/records_screenshot.png.png';   // ← Records & Reports page
import imgClaims   from '../Image/claims_screenshot.png.png';    // ← Claims PWP page
import imgApproval from '../Image/approval_screenshot.png';  // ← Marketing Approvals page
// Kung wala pang lahat, okay lang — may fallback placeholder

import { useState } from 'react';

const tabs = [
  {
    label: 'Records & Reports',
    desc: 'View all PWP transactions, filter by date, export to XLSX — full audit trail in one place.',
    img: imgRecords,   // ← comment out kung wala pang screenshot, at uncomment ang placeholder sa baba
  },
  {
    label: 'Claims',
    desc: 'Submit Claims PWP, SRF, and SKU requests with distributor, activity, and branch selection.',
    img: imgClaims,
  },
  {
    label: 'Marketing Approvals',
    desc: 'Approve or reject marketing requests with complete status tracking and notification flow.',
    img: imgApproval,
  },
];

const ProductPreview = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-blitz-bg border-t border-blitz-border py-16 px-8">
      <p className="text-center text-xs font-semibold text-blitz-light tracking-widest uppercase mb-2">
        See it in action
      </p>
      <h2 className="font-heading text-2xl font-semibold text-center text-gray-800 mb-1">
        Built for your workflow
      </h2>
      <p className="text-center text-sm text-gray-500 mb-8">
        Every screen designed for speed and clarity
      </p>

      {/* Tab buttons */}
      <div className="flex justify-center gap-2 flex-wrap mb-8">
        {tabs.map((t, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`text-sm px-5 py-2 rounded-full border transition font-medium ${
              active === i
                ? 'bg-blitz-light text-white border-blitz-light'
                : 'bg-white text-gray-600 border-blitz-border hover:border-blitz-light'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Preview card */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-white border border-blitz-border rounded-2xl overflow-hidden shadow-sm">

          {/* Browser top bar */}
          <div className="flex items-center gap-2 px-4 py-2.5 bg-blitz-blue border-b border-blitz-border">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
            <div className="flex-1 ml-3 bg-white/10 rounded px-3 py-1 text-white/60 text-xs">
              blitzportal.net / {tabs[active].label.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}
            </div>
          </div>

          {/* =====================================================
              🖼️ IMAGE AREA — Product Preview Screenshots
              Ang tabs array sa taas ang nag-co-control kung
              anong image ang lalabas per tab.

              KUNG WALA PANG SCREENSHOT:
              Comment out ang <img> below, uncomment ang placeholder div
          ===================================================== */}
          <img
            src={tabs[active].img}
            alt={tabs[active].label}
            className="w-full object-cover object-top transition-all duration-300"
            style={{ maxHeight: '420px' }}
          />

          {/* PLACEHOLDER — uncomment kung wala pang images:
          <div className="w-full bg-blitz-bg flex items-center justify-center" style={{ height: '380px' }}>
            <p className="text-blitz-blue/30 text-sm font-heading">[ {tabs[active].label} Screenshot ]</p>
          </div>
          */}

          {/* Caption */}
          <div className="px-6 py-4 border-t border-blitz-border bg-blitz-bg">
            <p className="text-sm text-gray-600 leading-relaxed">{tabs[active].desc}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductPreview;