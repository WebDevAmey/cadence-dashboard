export function Reports() {
  return (
    <div className="space-y-4">
      <div className="bg-surface-1 border border-border rounded-panel shadow-panel p-8 text-center">
        <h2 className="text-lg font-display font-semibold text-text-1 mb-2">Saved reports</h2>
        <p className="text-sm text-text-3 mb-6">Build and save custom views of your revenue data</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {['Monthly MRR Summary', 'Churn Analysis Q2', 'Expansion Pipeline', 'Enterprise Health Check'].map((name, i) => (
            <div key={i} className="bg-surface-2/50 border border-border rounded-control p-4 text-left hover:bg-surface-2 transition-colors cursor-pointer">
              <h3 className="text-sm font-medium text-text-1">{name}</h3>
              <p className="text-[11px] text-text-3 mt-1">Last run 2 days ago</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
