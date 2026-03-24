import Header from "../components/Header";

export default function Placeholder({ title }) {
  return (
    <>
      <Header title={title} subtitle="Screen coming soon" />
      <div className="rounded-3xl p-10 bg-white/5 border border-white/10 text-gray-300">
        {title} page is not implemented yet.
      </div>
    </>
  );
}

