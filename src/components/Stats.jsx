const stats = [
  { val: '5+',        label: 'Core modules' },
  { val: '100%',      label: 'Audit trail' },
  { val: 'Real-time', label: 'Approvals' },
  { val: '1 yr',      label: 'Free support' },
];

const Stats = () => (
  <div className="bg-white border-b border-blitz-border flex justify-center">
    {stats.map((s, i) => (
      <div
        key={i}
        className={`flex-1 max-w-[170px] text-center py-6 px-4 ${
          i < stats.length - 1 ? 'border-r border-blitz-border' : ''
        }`}
      >
        <div className="text-2xl font-heading font-semibold text-blitz-light">{s.val}</div>
        <div className="text-xs text-gray-400 mt-1 tracking-wide">{s.label}</div>
      </div>
    ))}
  </div>
);

export default Stats;