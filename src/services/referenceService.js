export async function fetchGenres() {
  const res = await fetch('/api/v1/showcases/genres/');
  if (!res.ok) throw new Error('Ошибка загрузки жанров');
  const data = await res.json();
  const map = {};
  data.forEach(g => {
    map[g.oid] = g.name;
  });
  return map;
}

export async function fetchLabels() {
  const res = await fetch('/api/v1/showcases/labels/');
  if (!res.ok) throw new Error('Ошибка загрузки метрик');
  const data = await res.json();
  const map = {};
  data.forEach(l => {
    map[l.oid] = l.name;
  });
  return map;
}
