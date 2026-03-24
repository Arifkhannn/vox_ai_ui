import { useMemo } from "react";
import { useSelector } from "react-redux";
import { FaWhatsapp } from "react-icons/fa";
import { SiGooglesheets, SiGooglecalendar } from "react-icons/si";
import { FileSpreadsheet, Video } from "lucide-react";

export default function ActiveIntegration() {
  const items = useSelector((state) => state.dashboard.activeIntegrations);

  const iconMap = useMemo(
    () => ({
      whatsapp: FaWhatsapp,
      excel: FileSpreadsheet,
      googlesheets: SiGooglesheets,
      googlecalendar: SiGooglecalendar,
      zoom: Video,
    }),
    []
  );

  return (
    <div className="col-span-3 bg-black/40 backdrop-blur-xl rounded-2xl p-4">
      <h3 className="text-sm mb-4">Active Integration</h3>

      {items.map((item, i) => {
        const Icon = item.iconKey ? iconMap[item.iconKey] : null;

        return (
          <div
            key={`${item.name}-${i}`}
            className="bg-white rounded-xl px-4 py-3 mb-3 text-sm text-gray-700 flex items-center gap-3 shadow-md"
          >
            {Icon ? <Icon className={item.iconClassName} /> : null}
            {item.name}
          </div>
        );
      })}
    </div>
  );
}
