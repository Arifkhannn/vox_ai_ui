import { useDispatch, useSelector } from "react-redux";
import ToggleSwitch from "../../components/ui/ToggleSwitch";
import { setSetting } from "../../store/slices/settingsSlice";

function SettingCard({ title, description, children }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
      <div className="mb-3">
        <div className="text-sm font-semibold">{title}</div>
        <div className="text-xs text-gray-300 mt-1">{description}</div>
      </div>
      {children}
    </div>
  );
}

export default function SettingsScreen() {
  const dispatch = useDispatch();
  const settings = useSelector((s) => s.settings);

  return (
    <div className="rounded-3xl p-6 bg-white/5 border border-white/10">
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-6">
          <SettingCard title="Theme" description="Switch UI theme">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-200">Dark Mode</div>
              <ToggleSwitch
                checked={settings.theme === "dark"}
                onChange={(checked) => dispatch(setSetting({ key: "theme", value: checked ? "dark" : "light" }))}
                onLabel="On"
                offLabel="Off"
              />
            </div>
          </SettingCard>
        </div>

        <div className="col-span-12 md:col-span-6">
          <SettingCard title="Notifications" description="Enable/disable system notifications">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-200">Push Notifications</div>
              <ToggleSwitch
                checked={settings.notifications}
                onChange={(checked) => dispatch(setSetting({ key: "notifications", value: checked }))}
                onLabel="On"
                offLabel="Off"
              />
            </div>
          </SettingCard>
        </div>

        <div className="col-span-12 md:col-span-6">
          <SettingCard title="Lead Assignment" description="Auto-assign leads to agents">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-200">Auto Assign Leads</div>
              <ToggleSwitch
                checked={settings.autoAssignLeads}
                onChange={(checked) => dispatch(setSetting({ key: "autoAssignLeads", value: checked }))}
                onLabel="On"
                offLabel="Off"
              />
            </div>
          </SettingCard>
        </div>

        <div className="col-span-12 md:col-span-6">
          <SettingCard title="Timezone" description="Used for schedules and reports">
            <select
              value={settings.timezone}
              onChange={(e) => dispatch(setSetting({ key: "timezone", value: e.target.value }))}
              className="w-full bg-white/10 text-white text-sm rounded-xl px-4 py-3 outline-none border border-white/10"
            >
              {["Asia/Kolkata", "UTC", "America/New_York", "Europe/London"].map((tz) => (
                <option key={tz} value={tz}>
                  {tz}
                </option>
              ))}
            </select>
          </SettingCard>
        </div>
      </div>
    </div>
  );
}

