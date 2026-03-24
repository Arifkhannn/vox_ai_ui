export default function TextInput({ value, onChange, placeholder }) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full bg-white/10 text-white placeholder:text-gray-400 text-sm rounded-xl px-4 py-3 outline-none border border-white/10 focus:border-white/20"
    />
  );
}

