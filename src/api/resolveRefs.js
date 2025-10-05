import axios from "axios";

const genreApi = import.meta.env.VITE_GENRE_API_URL;

export async function resolveRefs(showcases) {
  if (!Array.isArray(showcases)) return showcases;
  const refRegex = /([a-zA-Z_]+):(\d+)/;
  const foundRefs = showcases.flatMap((item) => {
    if (!item.metadata) return [];
    return Object.values(item.metadata).filter((v) => refRegex.test(v));
  });
  const grouped = foundRefs.reduce((acc, ref) => {
    const [, type, id] = ref.match(refRegex);
    if (!acc[type]) acc[type] = new Set();
    acc[type].add(id);
    return acc;
  }, {});

  const genres = grouped.genre ? Array.from(grouped.genre) : [];

  let genreMap = {};
  if (genres.length > 0) {
    try {
      const responses = await Promise.all(
        genres.map((id) => axios.get(`${genreApi}${id}/`))
      );
      responses.forEach((r) => {
        genreMap[r.data.id] = r.data;
      });
    } catch (err) {
      console.warn("Genre resolving failed:", err);
    }
  }

  return showcases.map((item) => {
    if (!item.metadata) return item;
    const newMeta = {};
    for (const [key, value] of Object.entries(item.metadata)) {
      const match = value.match(refRegex);
      if (match && match[1] === "genre") {
        const genreId = match[2];
        newMeta[key] = genreMap[genreId]?.name || value;
      } else {
        newMeta[key] = value;
      }
    }
    return { ...item, metadata: newMeta };
  });
}