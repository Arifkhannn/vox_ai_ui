export default function ToggleSwitch({ checked, onChange, onLabel = "Connected", offLabel = "Connect" }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={
          checked
            ? "px-6 py-1.5 rounded-lg bg-emerald-200 text-emerald-800 text-xs font-medium"
            : "px-6 py-1.5 rounded-lg bg-rose-300 text-rose-900 text-xs font-medium"
        }
      >
        {checked ? onLabel : offLabel}
      </button>

      <button
        type="button"
        aria-label="toggle"
        onClick={() => onChange(!checked)}
        className={
          checked
            ? "w-11 h-6 rounded-full bg-emerald-500 flex items-center justify-end px-1"
            : "w-11 h-6 rounded-full bg-white/30 flex items-center justify-start px-1"
        }
      >
        <span className="w-4 h-4 rounded-full bg-white" />
      </button>
    </div>
  );
}

