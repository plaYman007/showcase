const API_PREFIX = "/api/v1";

async function safeJsonFetch(url) {
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Fetch ${url} failed: ${res.status} ${text}`);
  }
  return res.json();
}

async function fetchGenresMap() {
  const url = `${API_PREFIX}/metadata/genres/`;
  const arr = await safeJsonFetch(url);
  if (!Array.isArray(arr)) return {};
  return Object.fromEntries(arr.map((g) => [g.oid, g.name]));
}

async function fetchLabelsMap() {
  const url = `${API_PREFIX}/metadata/labels/`;
  try {
    const arr = await safeJsonFetch(url);
    if (!Array.isArray(arr)) return {};
    return Object.fromEntries(arr.map((l) => [l.oid, l.name]));
  } catch (err) {
    console.warn("fetchLabelsMap failed:", err.message || err);
    return {};
  }
}

export async function fetchShowcases() {
  let genreMap = {};
  let labelMap = {};
  try {
    [genreMap, labelMap] = await Promise.all([fetchGenresMap(), fetchLabelsMap()]);
  } catch (err) {
    console.warn("Reference fetch failed (continuing):", err.message || err);
  }
  const showUrl = `${API_PREFIX}/showcases/showcases/mainpage/web/`;
  const json = await safeJsonFetch(showUrl);

  let slides = [];
  if (Array.isArray(json)) slides = json;
  else if (Array.isArray(json.slides)) slides = json.slides;
  else if (json.data && Array.isArray(json.data.slides)) slides = json.data.slides;
  else if (Array.isArray(json.data)) slides = json.data;
  else {
    for (const v of Object.values(json || {})) {
      if (Array.isArray(v)) {
        slides = v;
        break;
      }
    }
  }

  if (!Array.isArray(slides)) {
    console.warn("fetchShowcases: could not find slides array, returning []", json);
    return [];
  }

  const items = slides.map((slide, idx) => {
    const content = slide.title ?? slide.preview ?? slide;
    const contentOid = content?.oid ?? slide?.oid ?? `item-${idx}`;
    const poster = Array.isArray(content?.assets)
      ? content.assets.find((a) => a.asset_type === "Poster")
      : null;
    const banner = Array.isArray(content?.assets)
      ? content.assets.find((a) => a.asset_type === "Banner")
      : null;
    const anyAsset = Array.isArray(content?.assets) ? content.assets[0] : null;
    const resize = poster?.resize_url ?? banner?.resize_url ?? anyAsset?.resize_url ?? "";

    const resolvedImage = resize ? resize.replace("{w}x{h}", "400x600") : "";

    const genresOids = Array.isArray(content?.genres) ? content.genres : [];
    const labelsOids = Array.isArray(content?.labels) ? content.labels : [];

    const genres = genresOids.map((g) => {
      if (!g) return g;
      if (typeof g === "string") return genreMap[g] ?? g;
      return g.name ?? g.oid ?? JSON.stringify(g);
    });

    const labels = labelsOids.map((l) => {
      if (!l) return l;
      if (typeof l === "string") return labelMap[l] ?? l;
      return l.name ?? l.oid ?? JSON.stringify(l);
    });

    return {
      id: String(contentOid),
      name: content?.title ?? content?.name ?? "",
      description: content?.synopsis ?? content?.description ?? "",
      image: resolvedImage,
      age: content?.age ?? null,
      air_date: content?.air_date ?? null,
      genres,
      labels,
      raw: content,
    };
  });

  return items;
}