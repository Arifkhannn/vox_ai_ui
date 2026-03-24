import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import TextInput from "../../components/ui/TextInput";
import ToggleSwitch from "../../components/ui/ToggleSwitch";
import { addUser, setUserQuery, toggleUserStatus } from "../../store/slices/userManagementSlice";

function UserRow({ user, onToggle }) {
  return (
    <div className="grid grid-cols-12 gap-3 items-center px-4 py-3 border-t border-white/5 text-sm">
      <div className="col-span-4 text-gray-200">
        <div className="font-medium">{user.name}</div>
        <div className="text-xs text-gray-400">{user.handle}</div>
      </div>
      <div className="col-span-3 text-gray-200">{user.role}</div>
      <div className="col-span-3 text-gray-300">{user.status}</div>
      <div className="col-span-2 flex justify-end">
        <ToggleSwitch checked={user.status === "Active"} onChange={onToggle} onLabel="Active" offLabel="Inactive" />
      </div>
    </div>
  );
}

export default function UserManagementScreen() {
  const dispatch = useDispatch();
  const { users, query } = useSelector((s) => s.userManagement);

  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [role, setRole] = useState("Agent");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => `${u.name} ${u.handle} ${u.role}`.toLowerCase().includes(q));
  }, [query, users]);

  return (
    <div className="rounded-3xl p-6 bg-white/5 border border-white/10">
      <div className="grid grid-cols-12 gap-3 mb-5">
        <div className="col-span-12 md:col-span-4">
          <TextInput value={query} onChange={(v) => dispatch(setUserQuery(v))} placeholder="Search users..." />
        </div>

        <div className="col-span-12 md:col-span-3">
          <TextInput value={name} onChange={setName} placeholder="Full name" />
        </div>
        <div className="col-span-12 md:col-span-3">
          <TextInput value={handle} onChange={setHandle} placeholder="@handle" />
        </div>
        <div className="col-span-8 md:col-span-1">
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full bg-white/10 text-white text-sm rounded-xl px-3 py-3 outline-none border border-white/10"
          >
            {["Admin", "HR Admin", "Agent"].map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
        <div className="col-span-4 md:col-span-1">
          <button
            type="button"
            onClick={() => {
              const n = name.trim();
              const h = handle.trim();
              if (!n || !h) return;
              dispatch(addUser({ name: n, handle: h.startsWith("@") ? h : `@${h}`, role }));
              setName("");
              setHandle("");
              setRole("Agent");
            }}
            className="w-full px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 transition text-sm font-medium"
          >
            Add
          </button>
        </div>
      </div>

      <div className="rounded-2xl overflow-hidden border border-white/10">
        <div className="grid grid-cols-12 gap-3 px-4 py-3 bg-white/10 text-xs text-gray-200">
          <div className="col-span-4">User</div>
          <div className="col-span-3">Role</div>
          <div className="col-span-3">Status</div>
          <div className="col-span-2 text-right">Toggle</div>
        </div>

        {filtered.map((user) => (
          <UserRow key={user.id} user={user} onToggle={() => dispatch(toggleUserStatus(user.id))} />
        ))}
      </div>
    </div>
  );
}

