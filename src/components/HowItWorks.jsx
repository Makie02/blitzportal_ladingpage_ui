const steps = [
  { num: '1', title: 'Submit request',   desc: 'Agent creates a marketing request with all required details and attachments.' },
  { num: '2', title: 'Review & approve', desc: 'Manager receives real-time notification and acts on the request.' },
  { num: '3', title: 'Execute activity', desc: 'Approved activities are tracked and logged automatically in the system.' },
  { num: '4', title: 'Report & analyze', desc: 'Generate reports and monitor budget utilization in real time.' },
];

const HowItWorks = () => (
  <section id="how" className="bg-white border-t border-blitz-border py-16 px-8">
    <p className="text-center text-xs font-semibold text-blitz-light tracking-widest uppercase mb-2">
      How it works
    </p>
    <h2 className="font-heading text-2xl font-semibold text-center text-gray-800 mb-10">
      Simple process, powerful results
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
      {steps.map((s, i) => (
        <div key={i} className="text-center relative">
          <div className="w-10 h-10 rounded-full bg-blitz-light text-white flex items-center justify-center font-heading font-semibold text-base mx-auto mb-3">
            {s.num}
          </div>
          <h3 className="font-heading font-semibold text-sm text-gray-800 mb-1">{s.title}</h3>
          <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
          {i < steps.length - 1 && (
            <div className="hidden md:block absolute top-5 -right-3 text-blitz-border text-lg">›</div>
          )}
        </div>
      ))}
    </div>
  </section>
);

export default HowItWorks;