import { useState, useMemo } from "react";
import { useShowcases } from "../hooks/useShowcases";
import ShowcaseGrid from "../components/ShowcaseGrid";
import GenreFilter from "../components/GenreFilter";
import Loader from "../components/Loader";
import Modal from "../components/Modal";

export default function ShowcasePage() {
  const { data, isLoading, isError, genres, labels } = useShowcases();
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [activeItem, setActiveItem] = useState(null);

  const filtered = useMemo(() => {
    if (!data) return [];
    if (!selectedGenre) return data;
    return data.filter(i => i.title.genres?.includes(selectedGenre));
  }, [data, selectedGenre]);

  if (isLoading) return <Loader />;
  if (isError)
    return <div className="text-center text-red-500 mt-10">Ошибка загрузки данных 😔</div>;

  return (
    <div>
      <GenreFilter
        genres={Object.values(genres || {})}
        selected={selectedGenre}
        onChange={setSelectedGenre}
      />
      <ShowcaseGrid
        items={filtered}
        onSelect={setActiveItem}
        genresMap={genres}
        labelsMap={labels}
      />
      <Modal item={activeItem} onClose={() => setActiveItem(null)} />
    </div>
  );
}