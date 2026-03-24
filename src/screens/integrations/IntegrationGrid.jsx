import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { PhoneCall, Video, MessageSquare, Mail, Calendar } from "lucide-react";
import { SiTwilio, SiGooglesheets } from "react-icons/si";
import { FaWhatsapp } from "react-icons/fa";
import IntegrationCard from "./IntegrationCard";
import { toggleIntegration } from "../../store/slices/integrationsSlice";

export default function IntegrationGrid() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.integrations.items);

  const iconMap = useMemo(
    () => ({
      sip: <PhoneCall className="w-5 h-5 text-blue-600" />,
      twilio: <SiTwilio className="w-5 h-5 text-red-600" />,
      zoom: <Video className="w-5 h-5 text-blue-600" />,
      googleMeet: <Video className="w-5 h-5 text-green-600" />,
      googleSheet: <SiGooglesheets className="w-5 h-5 text-green-600" />,
      googleDoc: <MessageSquare className="w-5 h-5 text-blue-600" />,
      googleCalendar: <Calendar className="w-5 h-5 text-green-600" />,
      sms: <MessageSquare className="w-5 h-5 text-blue-600" />,
      smtp: <Mail className="w-5 h-5 text-blue-600" />,
      whatsapp: <FaWhatsapp className="w-5 h-5 text-green-600" />,
      odoo: <MessageSquare className="w-5 h-5 text-purple-600" />,
      zoho: <MessageSquare className="w-5 h-5 text-orange-600" />,
      salesforce: <MessageSquare className="w-5 h-5 text-sky-600" />,
      leadsquare: <MessageSquare className="w-5 h-5 text-indigo-600" />,
      hubspot: <MessageSquare className="w-5 h-5 text-orange-600" />,
    }),
    []
  );

  return (
    <div className="rounded-3xl p-6 bg-white/5 border border-white/10">
      <div className="grid grid-cols-12 gap-5">
        {items.map((item) => (
          <div key={item.id} className="col-span-12 md:col-span-6 xl:col-span-3">
            <IntegrationCard
              name={item.name}
              description={item.description}
              icon={iconMap[item.iconKey] ?? <MessageSquare className="w-5 h-5 text-gray-600" />}
              connected={item.connected}
              onToggle={() => dispatch(toggleIntegration(item.id))}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

