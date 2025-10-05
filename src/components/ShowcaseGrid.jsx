import ShowcaseCard from "./ShowcaseCard";

export default function ShowcaseGrid({ items = [], onSelect }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
      {items.map((it) => (
        <ShowcaseCard key={it.id} item={it} onSelect={onSelect} />
      ))}
    </div>
  );
}