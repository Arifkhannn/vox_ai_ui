import Header from "../components/Header";
import UserManagementScreen from "../screens/userManagement/UserManagementScreen";

export default function UserManagement() {
  return (
    <>
      <Header title="User Management" subtitle="Create users and manage access" />
      <UserManagementScreen />
    </>
  );
}

