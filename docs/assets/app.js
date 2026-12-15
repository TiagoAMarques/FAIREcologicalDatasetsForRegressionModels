// Change this release token whenever catalogue data are updated. It prevents
// browsers and the GitHub Pages CDN from reusing an older CSV response.
const CATALOGUE_RELEASE = "20261215-2";
const DATA_FILE = `data/ecological_datasets_metadata.csv?v=${CATALOGUE_RELEASE}`;
const LINKS_FILE = `data/data_links.csv?v=${CATALOGUE_RELEASE}`;

function parseCSV(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i], next = text[i + 1];
    if (quoted && c === '"' && next === '"') { field += '"'; i++; }
    else if (c === '"') quoted = !quoted;
    else if (c === ',' && !quoted) { row.push(field); field = ""; }
    else if ((c === '\n' || c === '\r') && !quoted) {
      if (c === '\r' && next === '\n') i++;
      row.push(field); field = "";
      if (row.some(value => value.length)) rows.push(row);
      row = [];
    } else field += c;
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  const headers = rows.shift().map(h => h.trim());
  return rows.map(values => Object.fromEntries(headers.map((h, i) => [h, values[i] ?? ""])));
}

const splitModels = value => value.split(/[;,]/).map(s => s.trim()).filter(Boolean);
const shortModels = value => {
  const matches = value.match(/\b(LM|GLM|GAM|LMM|GLMM|GAMM|GEE|N-mixture)\b|occupancy|survival|capture.?recapture|spatial|time.?series|movement|classification|ordination/gi) || [];
  return [...new Set(matches.map(x => x.replace(/capture.?recapture/i, "capture–recapture").replace(/time.?series/i, "time series")))].slice(0, 5);
};

async function loadCatalogue() {
  const [dataText, linkText] = await Promise.all([
    fetch(DATA_FILE).then(r => { if (!r.ok) throw new Error("metadata unavailable"); return r.text(); }),
    fetch(LINKS_FILE).then(r => { if (!r.ok) throw new Error("links unavailable"); return r.text(); })
  ]);
  const datasets = parseCSV(dataText);
  const linkMap = Object.fromEntries(parseCSV(linkText).map(x => [x.folder, x]));
  datasets.forEach(d => Object.assign(d, linkMap[d.folder] || {}));
  return datasets;
}

function card(dataset) {
  const article = document.createElement("article");
  article.className = "dataset-card";
  const tags = shortModels(dataset.modelling_uses);
  const link = dataset.url
    ? `<a class="card-link" href="${dataset.url}" target="_blank" rel="noopener">Open ${dataset.link_type.toLowerCase()}</a>`
    : `<a class="card-link missing" href="#contribute">Help add the public data link</a>`;
  article.innerHTML = `
    <div class="card-meta"><span>${dataset.year}</span><span>${dataset.folder}</span></div>
    <h3>${dataset.title}</h3>
    <p>${dataset.ecological_context}. ${dataset.key_characteristics}.</p>
    <div class="tags">${tags.map(tag => `<span class="tag">${tag}</span>`).join("")}</div>
    ${link}`;
  return article;
}

function setupFilters(datasets) {
  const search = document.querySelector("#search");
  const model = document.querySelector("#model-filter");
  const link = document.querySelector("#link-filter");
  const grid = document.querySelector("#dataset-grid");
  const status = document.querySelector("#results-status");

  const approaches = [...new Set(datasets.flatMap(d => shortModels(d.modelling_uses)))].sort((a,b) => a.localeCompare(b));
  approaches.forEach(value => model.add(new Option(value, value.toLowerCase())));

  function render() {
    const query = search.value.trim().toLowerCase();
    const approach = model.value;
    const linkState = link.value;
    const filtered = datasets.filter(d => {
      const haystack = [d.title, d.ecological_context, d.key_characteristics, d.modelling_uses, d.folder].join(" ").toLowerCase();
      const matchesQuery = !query || haystack.includes(query);
      const matchesModel = !approach || shortModels(d.modelling_uses).some(x => x.toLowerCase() === approach);
      const matchesLink = !linkState || (linkState === "linked" ? Boolean(d.url) : !d.url);
      return matchesQuery && matchesModel && matchesLink;
    });
    grid.replaceChildren(...filtered.map(card));
    status.textContent = `${filtered.length} of ${datasets.length} datasets shown`;
  }
  [search, model, link].forEach(el => el.addEventListener("input", render));
  render();
}

loadCatalogue().then(datasets => {
  document.querySelector("#dataset-count").textContent = datasets.length;
  document.querySelector("#linked-count").textContent = datasets.filter(d => d.url).length;
  document.querySelector("#model-count").textContent = new Set(datasets.flatMap(d => shortModels(d.modelling_uses))).size;
  setupFilters(datasets);
}).catch(error => {
  document.querySelector("#results-status").textContent = `The interactive catalogue could not load (${error.message}). Open the full teaching catalogue instead.`;
});
