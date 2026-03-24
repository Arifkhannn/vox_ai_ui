import Header from "../components/Header";
import SettingsScreen from "../screens/settings/SettingsScreen";

export default function Settings() {
  return (
    <>
      <Header title="Settings" subtitle="Control application preferences" />
      <SettingsScreen />
    </>
  );
}

