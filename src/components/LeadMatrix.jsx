import { useSelector } from "react-redux";

export default function LeadMatrix() {
  const data = useSelector((state) => state.dashboard.leadMatrix);

  return (
    <div className="col-span-4 bg-white/80 backdrop-blur-xl border border-white/20 rounded-2xl p-4 flex flex-col justify-between">
      <h3 className="text-sm font-medium text-gray-700 mb-4">Lead Matrix</h3>

      {data.map((item, i) => (
        <div key={i} className="mb-3">
          <p className="text-xs text-gray-600 mb-1">{item.label}</p>

          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className={`${item.color} h-2 rounded-full`} style={{ width: item.width }} />
          </div>
        </div>
      ))}
    </div>
  );
}
