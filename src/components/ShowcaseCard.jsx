export default function ShowcaseCard({ item, onSelect }) {
  const title = item?.name || "Без названия";
  const description = item?.description || "";
  const image = item?.image || "";

  return (
    <div
      onClick={() => onSelect?.(item)}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow hover:shadow-lg overflow-hidden cursor-pointer transition transform hover:scale-[1.02]"
    >
      {image ? (
        <img src={image} alt={title} loading="lazy" className="w-full h-56 object-cover" />
      ) : (
        <div className="w-full h-56 bg-gray-100 dark:bg-gray-700 flex items-center justify-center">Нет изображения</div>
      )}
      <div className="p-4">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3 mt-2">{description}</p>

        {item.genres && item.genres.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {item.genres.map((g, i) => (
              <span key={i} className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
                {g}
              </span>
            ))}
          </div>
        )}

        <div className="mt-2 text-xs text-gray-500">
          {item.labels && item.labels.length > 0 ? item.labels.join(", ") : "Метрики: —"}
        </div>
      </div>
    </div>
  );
}