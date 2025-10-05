export default function Modal({ item, onClose }) {
  if (!item) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white dark:bg-gray-900 rounded-xl w-full max-w-3xl overflow-auto" onClick={(e)=>e.stopPropagation()}>
        {item.image && <img src={item.image} alt={item.name} className="w-full h-64 object-cover rounded-t-xl" />}
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-2">{item.name}</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">{item.description}</p>
          <p className="text-sm text-gray-600"><strong>Жанры:</strong> {item.genres.join(", ") || "—"}</p>
          <p className="text-sm text-gray-600"><strong>Метрики:</strong> {item.labels.join(", ") || "—"}</p>
        </div>
        <button onClick={onClose} className="absolute top-3 right-3 p-2 bg-gray-200 rounded-full">✕</button>
      </div>
    </div>
  );
}