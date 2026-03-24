import { useDispatch, useSelector } from "react-redux";
import PillSelect from "../../components/ui/PillSelect";
import { setDatePart, setViewMode } from "../../store/slices/scheduleSlice";

function PinCard({ pin }) {
  return (
    <div className="bg-white rounded-xl px-4 py-3 w-[240px] shadow-md border border-gray-100">
      <p className="text-[11px] text-purple-600 font-semibold">{pin.title}</p>
      <p className="text-xs text-gray-700">{pin.subtitle}</p>
      <p className="text-[11px] text-green-600 mt-1">{pin.range}</p>
    </div>
  );
}

export default function ScheduleBoard() {
  const dispatch = useDispatch();
  const { times, dates, pins, day, month, year, viewMode } = useSelector((s) => s.schedule);

  return (
    <div className="rounded-3xl p-6 bg-white/5 border border-white/10">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex-1 rounded-full bg-white/10 px-6 py-3 text-sm text-yellow-200/90">
          Select The Date and Time to View the Pin Data
        </div>

        <PillSelect value={day} onChange={(v) => dispatch(setDatePart({ key: "day", value: v }))} options={["07", "08", "09", "10", "11"]} />
        <PillSelect value={month} onChange={(v) => dispatch(setDatePart({ key: "month", value: v }))} options={["08", "09", "10", "11"]} />
        <PillSelect value={year} onChange={(v) => dispatch(setDatePart({ key: "year", value: v }))} options={["09", "10", "11"]} />

        <button
          type="button"
          onClick={() => dispatch(setViewMode("scheduled"))}
          className={viewMode === "scheduled" ? "px-4 py-2 rounded-full bg-white text-gray-800 text-xs" : "px-4 py-2 rounded-full bg-white/30 text-white text-xs"}
        >
          View Scheduled
        </button>
        <button
          type="button"
          onClick={() => dispatch(setViewMode("campaign"))}
          className={viewMode === "campaign" ? "px-4 py-2 rounded-full bg-white text-gray-800 text-xs" : "px-4 py-2 rounded-full bg-white/30 text-white text-xs"}
        >
          Campaign
        </button>
      </div>

      <div className="rounded-3xl p-6 relative h-[560px] overflow-hidden bg-gradient-to-r from-[#3b4657] via-[#59606d] to-[#b5a36b]">
        {/* TIME HEADER */}
        <div className="grid grid-cols-8 ml-28 text-xs text-gray-200 mb-4">
          {times.map((t, i) => (
            <div key={i} className="text-center">
              {t}
            </div>
          ))}
        </div>

        {/* GRID AREA */}
        <div className="relative h-full">
          {/* LEFT DATE LABELS */}
          <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-200">
            {dates.map((d, i) => (
              <div key={i} className="h-[70px] flex items-center">
                {d}
              </div>
            ))}
          </div>

          {/* VERTICAL GRID LINES */}
          <div className="absolute left-28 right-0 top-0 bottom-0 grid grid-cols-8">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="border-l border-white/20"></div>
            ))}
          </div>

          {/* HORIZONTAL GRID LINES */}
          <div className="absolute left-28 right-0 top-0 bottom-0 flex flex-col justify-between">
            {Array.from({ length: dates.length }).map((_, i) => (
              <div key={i} className="border-t border-white/20"></div>
            ))}
          </div>

          {/* PIN CARDS */}
          <div className="absolute left-28 right-0 top-0 bottom-0">
            {pins.map((pin) => (
              <div
                key={pin.id}
                className="absolute"
                style={{
                  top: `${pin.dateIdx * 70 + 8}px`,
                  left: `${pin.timeIdx * 140 + 18}px`,
                }}
              >
                <PinCard pin={pin} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

