const STORAGE_KEY = "estoque-facil-products-v1";
const get = (id) => document.getElementById(id);
const editor = get("editor");
const form = get("product-form");
const nameField = get("name");
const categoryField = get("category");
const unitField = get("unit");
const collator = new Intl.Collator("pt-BR", { sensitivity: "base", numeric: true });
let editing = null;
let products = loadCatalog();

function notice(message) {
  get("notice").textContent = message;
}

function loadCatalog() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    notice("Não foi possível ler o catálogo salvo neste navegador.");
    return [];
  }
}

function saveCatalog(next) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    notice("O navegador não conseguiu salvar a alteração.");
    return false;
  }
  products = next;
  render();
  return true;
}

function sortedCatalog() {
  return [...products].sort((a, b) =>
    collator.compare(a.category, b.category) || collator.compare(a.name, b.name)
  );
}

function normalize(value) {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

function addCells(row, values) {
  for (const value of values) row.insertCell().textContent = value;
}

function makeAction(label, product, handler) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "text-button";
  button.textContent = label;
  button.setAttribute("aria-label", label + " " + product.name);
  button.addEventListener("click", handler);
  return button;
}

function renderCatalog(items) {
  const query = normalize(get("search").value.trim());
  const visible = items.filter((item) => normalize(item.name + " " + item.category).includes(query));
  const rows = get("catalog-rows");
  rows.replaceChildren();
  for (const item of visible) {
    const row = rows.insertRow();
    addCells(row, [item.name, item.category, item.unit]);
    row.insertCell().append(
      makeAction("Editar", item, () => openEditor(item)),
      makeAction("Excluir", item, () => removeProduct(item))
    );
  }

  get("catalog-table").hidden = visible.length === 0;
  const empty = get("empty");
  empty.hidden = visible.length > 0;
  empty.textContent = items.length ? "Nenhum produto encontrado." : "Cadastre o primeiro produto para montar a folha.";
  const total = items.length + (items.length === 1 ? " produto no catálogo" : " produtos no catálogo");
  get("count").textContent = query ? visible.length + " na busca · " + total : total;
}

function renderSheet(items) {
  const rows = get("print-rows");
  rows.replaceChildren();
  let lastCategory;
  for (const item of items) {
    const row = rows.insertRow();
    if (item.category !== lastCategory) row.className = "category-start";
    lastCategory = item.category;
    addCells(row, [item.name, item.category, item.unit, ""]);
    for (let index = 0; index < 2; index++) {
      const box = document.createElement("span");
      box.className = "paper-checkbox";
      box.setAttribute("aria-hidden", "true");
      row.insertCell().append(box);
    }
  }
}

function render() {
  const items = sortedCatalog();
  renderCatalog(items);
  renderSheet(items);
  get("print").disabled = items.length === 0;
}

function openEditor(product = null) {
  editing = product;
  form.reset();
  nameField.setCustomValidity("");
  categoryField.setCustomValidity("");
  get("editor-title").textContent = product ? "Editar produto" : "Novo produto";
  nameField.value = product?.name ?? "";
  categoryField.value = product?.category ?? "";
  unitField.value = product?.unit ?? "un";
  editor.showModal();
  nameField.focus();
}

function removeProduct(product) {
  if (!confirm("Excluir “" + product.name + "” do catálogo?")) return;
  if (saveCatalog(products.filter((item) => item.id !== product.id))) {
    notice("Produto excluído.");
    get("add").focus();
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameField.value.trim();
  const category = categoryField.value.trim();
  nameField.setCustomValidity(name ? "" : "Informe o nome do produto.");
  categoryField.setCustomValidity(category ? "" : "Informe uma categoria.");
  if (!form.reportValidity()) return;

  const product = {
    ...editing,
    id: editing?.id ?? (crypto.randomUUID?.() ?? String(Date.now())),
    name,
    category,
    unit: unitField.value
  };
  const next = editing
    ? products.map((item) => item.id === product.id ? product : item)
    : [...products, product];
  if (saveCatalog(next)) {
    editor.close();
    notice("Produto salvo.");
  }
});

for (const field of [nameField, categoryField]) {
  field.addEventListener("input", () => field.setCustomValidity(""));
}
get("search").addEventListener("input", () => renderCatalog(sortedCatalog()));
get("add").addEventListener("click", () => openEditor());
get("cancel").addEventListener("click", () => editor.close());
get("print").addEventListener("click", () => window.print());
render();
