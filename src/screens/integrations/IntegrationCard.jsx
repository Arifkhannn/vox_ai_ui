import ToggleSwitch from "../../components/ui/ToggleSwitch";

export default function IntegrationCard({ name, description, icon, connected, onToggle }) {
  return (
    <div className="bg-white/95 rounded-2xl p-5 shadow-md flex flex-col justify-between min-h-[150px]">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">{icon}</div>
        <div className="flex-1">
          <h4 className="text-sm font-semibold text-gray-900">{name}</h4>
          <p className="text-[11px] text-gray-500 leading-relaxed mt-1">{description}</p>
        </div>
      </div>

      <div className="mt-4">
        <ToggleSwitch checked={connected} onChange={onToggle} />
      </div>
    </div>
  );
}

