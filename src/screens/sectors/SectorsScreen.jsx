import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import TextInput from "../../components/ui/TextInput";
import ToggleSwitch from "../../components/ui/ToggleSwitch";
import { addSector, setSectorQuery, toggleSectorActive } from "../../store/slices/sectorsSlice";

function SectorRow({ sector, onToggle }) {
  return (
    <div className="grid grid-cols-12 gap-3 items-center px-4 py-3 border-t border-white/5 text-sm">
      <div className="col-span-3 text-gray-200">{sector.code}</div>
      <div className="col-span-5 text-gray-200">{sector.name}</div>
      <div className="col-span-2 text-gray-300">{sector.leadCount}</div>
      <div className="col-span-2 flex justify-end">
        <ToggleSwitch checked={sector.active} onChange={onToggle} onLabel="Active" offLabel="Inactive" />
      </div>
    </div>
  );
}

export default function SectorsScreen() {
  const dispatch = useDispatch();
  const { sectors, query } = useSelector((s) => s.sectors);
  const [code, setCode] = useState("");
  const [name, setName] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sectors;
    return sectors.filter((s) => `${s.code} ${s.name}`.toLowerCase().includes(q));
  }, [query, sectors]);

  return (
    <div className="rounded-3xl p-6 bg-white/5 border border-white/10">
      <div className="flex items-center gap-3 mb-5">
        <div className="flex-1">
          <TextInput value={query} onChange={(v) => dispatch(setSectorQuery(v))} placeholder="Search sectors..." />
        </div>

        <div className="w-[140px]">
          <TextInput value={code} onChange={setCode} placeholder="Code" />
        </div>
        <div className="w-[220px]">
          <TextInput value={name} onChange={setName} placeholder="Name" />
        </div>
        <button
          type="button"
          onClick={() => {
            const c = code.trim();
            const n = name.trim();
            if (!c || !n) return;
            dispatch(addSector({ code: c, name: n }));
            setCode("");
            setName("");
          }}
          className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 transition text-sm font-medium"
        >
          Add
        </button>
      </div>

      <div className="rounded-2xl overflow-hidden border border-white/10">
        <div className="grid grid-cols-12 gap-3 px-4 py-3 bg-white/10 text-xs text-gray-200">
          <div className="col-span-3">Sector Code</div>
          <div className="col-span-5">Sector Name</div>
          <div className="col-span-2">Leads</div>
          <div className="col-span-2 text-right">Status</div>
        </div>

        {filtered.map((sector) => (
          <SectorRow key={sector.id} sector={sector} onToggle={() => dispatch(toggleSectorActive(sector.id))} />
        ))}
      </div>
    </div>
  );
}

