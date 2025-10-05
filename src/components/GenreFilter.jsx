export default function GenreFilter({ genres, selected, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 p-4">
      {["Все", ...genres].map((genre) => (
        <button
          key={genre}
          onClick={() => onChange(genre === "Все" ? null : genre)}
          className={`px-3 py-1 rounded-full text-sm font-medium transition ${
            selected === genre
              ? "bg-blue-600 text-white"
              : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
          }`}
        >
          {genre}
        </button>
      ))}
    </div>
  );
}