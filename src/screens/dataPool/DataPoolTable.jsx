import { useDispatch, useSelector } from "react-redux";
import PillSelect from "../../components/ui/PillSelect";
import { setFilter, setPage, setPageSize } from "../../store/slices/leadsSlice";

function Pagination({ page, totalPages, onPage }) {
  const pages = [];
  const start = Math.max(1, page - 1);
  const end = Math.min(totalPages, page + 2);
  for (let p = start; p <= end; p++) pages.push(p);

  return (
    <div className="flex items-center gap-2 text-xs text-gray-200">
      <button
        type="button"
        onClick={() => onPage(Math.max(1, page - 1))}
        className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center"
      >
        ‹
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onPage(p)}
          className={p === page ? "text-yellow-300" : "text-gray-300"}
        >
          {p}
        </button>
      ))}
      <button
        type="button"
        onClick={() => onPage(Math.min(totalPages, page + 1))}
        className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center"
      >
        ›
      </button>
    </div>
  );
}

export default function DataPoolTable() {
  const dispatch = useDispatch();
  const { totalLeads, filters, leads, page, pageSize } = useSelector((s) => s.leads);

  const totalPages = Math.max(1, Math.ceil(leads.length / pageSize));
  const startIdx = (page - 1) * pageSize;
  const pageRows = leads.slice(startIdx, startIdx + pageSize);

  return (
    <div className="rounded-3xl p-6 bg-white/5 border border-white/10">
      <div className="flex items-center justify-between mb-4">
        <div className="text-yellow-300 font-semibold">{totalLeads} Leads</div>

        <div className="flex items-center gap-3">
          <PillSelect
            value={filters.device}
            onChange={(v) => dispatch(setFilter({ key: "device", value: v }))}
            options={["Iphone 17 Pro", "Android", "Web"]} 
          />
          <PillSelect
            value={filters.assignedTo}
            onChange={(v) => dispatch(setFilter({ key: "assignedTo", value: v }))}
            options={["@Username", "Harsh Jaiswal", "Unassigned"]}
          />
          <PillSelect
            value={filters.sector}
            onChange={(v) => dispatch(setFilter({ key: "sector", value: v }))}
            options={["SF2D3", "P3SBIN43", "Sector A"]}
          />
          <PillSelect
            value={filters.leadStatus}
            onChange={(v) => dispatch(setFilter({ key: "leadStatus", value: v }))}
            options={["Nil", "Interested", "Not Interested"]}
          />
          <PillSelect
            value={filters.leadType}
            onChange={(v) => dispatch(setFilter({ key: "leadType", value: v }))}
            options={["Fresh", "Warm", "Hot"]}
          />
          <div className="text-xs text-gray-300 opacity-80">Filter's</div>
        </div>
      </div>

      <div className="rounded-3xl overflow-hidden border border-white/10">
        <div className="bg-white/10 px-4 py-3 text-xs text-gray-200 grid grid-cols-12 gap-3">
          <div className="col-span-1"> </div>
          <div className="col-span-2">Unique ID</div>
          <div className="col-span-2">Name</div>
          <div className="col-span-2">Number</div>
          <div className="col-span-2">Interested In</div>
          <div className="col-span-1">Assigned To</div>
          <div className="col-span-1">Sector</div>
          <div className="col-span-1">Status</div>
        </div>

        <div className="max-h-[520px] overflow-auto">
          {pageRows.map((row) => (
            <div key={row.id} className="px-4 py-3 text-xs text-gray-100 grid grid-cols-12 gap-3 border-t border-white/5">
              <div className="col-span-1">
                <span className="inline-block w-3 h-3 rounded-full border border-blue-400 bg-blue-400/30" />
              </div>
              <div className="col-span-2 text-gray-200">{row.uniqueId}</div>
              <div className="col-span-2 text-gray-200">{row.name}</div>
              <div className="col-span-2 text-gray-200">{row.number}</div>
              <div className="col-span-2">
                <span className="bg-white/80 text-gray-900 rounded-full px-3 py-1 inline-flex items-center gap-2">
                  {row.interestedIn}
                  <span className="w-4 h-4 rounded-full bg-blue-600 text-white inline-flex items-center justify-center text-[10px]">˅</span>
                </span>
              </div>
              <div className="col-span-1">
                <span className="bg-white/80 text-gray-900 rounded-full px-3 py-1 inline-flex items-center gap-2">
                  {row.assignedTo}
                  <span className="w-4 h-4 rounded-full bg-blue-600 text-white inline-flex items-center justify-center text-[10px]">˅</span>
                </span>
              </div>
              <div className="col-span-1">
                <span className="bg-white/80 text-gray-900 rounded-full px-3 py-1 inline-flex items-center gap-2">
                  {row.sector}
                  <span className="w-4 h-4 rounded-full bg-blue-600 text-white inline-flex items-center justify-center text-[10px]">˅</span>
                </span>
              </div>
              <div className="col-span-1">
                <span className="bg-white/80 text-gray-900 rounded-full px-3 py-1 inline-flex items-center gap-2">
                  {row.status}
                  <span className="w-4 h-4 rounded-full bg-blue-600 text-white inline-flex items-center justify-center text-[10px]">˅</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white/10 px-4 py-3 flex items-center justify-between text-xs text-gray-200">
          <div className="flex items-center gap-2">
            <span className="opacity-80">Display</span>
            <PillSelect
              value={String(pageSize)}
              onChange={(v) => dispatch(setPageSize(Number(v)))}
              options={["10", "20", "50"]}
            />
            <span className="opacity-80">out of {leads.length}</span>
          </div>
          <Pagination page={page} totalPages={totalPages} onPage={(p) => dispatch(setPage(p))} />
        </div>
      </div>
    </div>
  );
}

