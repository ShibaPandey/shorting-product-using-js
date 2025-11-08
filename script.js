const products = [
  {
    id: 1,
    name: "FourWheel",
    category: "Automobile",
    brand: "CRV",
    price: 35000,
    inSoock: true,
  },
  {
    id: 2,
    name: "TwoWheel",
    category: "Automobile",
    brand: "Bajaj",
    price: 5000,
    inSoock: true,
  },
  {
    id: 3,
    name: "threeWheel",
    category: "Automobile",
    brand: "Rixa",
    price: 3000,
    inSoock: true,
  },
  {
    id: 4,
    name: "FourWheel",
    category: "Automobile",
    brand: "toyota",
    price: 35900,
    inSoock: true,
  },
  {
    id: 5,
    name: "FourWheel",
    category: "Automobile",
    brand: "Nissan",
    price: 35600,
    inSoock: true,
  },
  {
    id: 6,
    name: "T-shirt",
    category: "clothing",
    brand: "Nike",
    price: 5000,
    inSoock: true,
  },
  {
    id: 7,
    name: "Hoodie",
    category: "clothing",
    brand: "Adidas",
    price: 3000,
    inSoock: true,
  },
  {
    id: 8,
    name: "Mac",
    category: "electronic",
    brand: "Apple Mac",
    price: 4000,
    inSoock: true,
  },
  {
    id: 9,
    name: "watch",
    category: "electronics",
    brand: "Rolex",
    price: 39000,
    inSoock: true,
  },
  {
    id: 10,
    name: "handwere",
    category: "watch",
    brand: "Patik phillip",
    price: 35000,
    inSoock: true,
  },
  {
    id: 11,
    name: "FourWheel",
    category: "Auto",
    brand: "Bmw",
    price: 45000,
    inSoock: true,
  },
  {
    id: 12,
    name: "FourWheel",
    category: "Auto",
    brand: "Benz",
    price: 39900,
    inSoock: true,
  },
  {
    id: 13,
    name: "FourWheel",
    category: "Auto",
    brand: "Rols roles",
    price: 305000,
    inSoock: true,
  },
  {
    id: 14,
    name: "FourWheel",
    category: "Auto",
    brand: "porce",
    price: 100000,
    inSoock: true,
  },
  {
    id: 15,
    name: "FourWheel",
    category: "Auto",
    brand: "Boggati",
    price: 50000,
    inSoock: true,
  },
  {
    id: 16,
    name: "tabel",
    category: "homeapplince",
    brand: "DiningTabel",
    price: 35000,
    inSoock: true,
  },
];
const state = {
  category: "all",
  min: null,
  max: null,
  stock: "any",
  sort: "default",
};
const grid = document.getElementById("productGrid");
const summary = document.getElementById("summary");
const categorySelect = document.getElementById("catageorySelect");
const searchInput = document.getElementById("searchInput");
const minPrice = document.getElementById("minPrice");
const maxPrice = document.getElementById("maxPrice");
const applyBtn = document.getElementById("applyBtn");
const clearBtn = document.getElementById("clearBtn");
const stockSelect = document.getElementById("stockSelect");
const sortSelect = document.getElementById("sortSelect");
function render(list) {
  grid.innerHTML = "";
  if (list.length === 0) {
    grid.innerHTML =
      '<div style="grid-column:1/-1; color:red">No products match the filter</div>';
    summary.textContent = "0 products";
    return;
  }
  summary.textContent = `${list.length} product(s) - showing results`;
  list.forEach((p) => {
    const div = document.createElement("div");
    div.className = "card";
    const name = escapeHTML(p.name || "");
    const brand = escapeHTML(p.brand || "");
    const category = capitalize(p.category || "");
    const price =
      typeof p.price === "number" ? p.price.toLocaleString() : p.price;
    const stockText = p.inSoock ? "In Stock" : "Out of stock";

    div.innerHTML = `
      <h3>${name}</h3>
      <div class="meta">${category} · ${brand}</div>
      <div class="price">$ ${price}</div>
      <div class="tags">
        <div class="tag">${stockText}</div>
        <div class="tag">ID: ${p.id}</div>
      </div>
    `;
    grid.appendChild(div);
  });
}

// filter logic
function applyFilters() {
  let list = products.slice();

  // category (case-insensitive, allow slight variations like "auto" vs "automobile")
  if (state.category !== "all") {
    const sel = state.category.toLowerCase();
    list = list.filter((p) => {
      const pcat = (p.category || "").toLowerCase();
      return pcat.includes(sel) || sel.includes(pcat);
    });
  }

  // search query by name or brand
  if (state.q) {
    const q = state.q.toLowerCase();
    list = list.filter(
      (p) =>
        (p.name || "").toLowerCase().includes(q) ||
        (p.brand || "").toLowerCase().includes(q)
    );
  }

  // price range
  if (state.min !== null) {
    list = list.filter(
      (p) => typeof p.price === "number" && p.price >= state.min
    );
  }
  if (state.max !== null) {
    list = list.filter(
      (p) => typeof p.price === "number" && p.price <= state.max
    );
  }

  // stock
  if (state.stock === "in") list = list.filter((p) => p.inSoock === true);
  if (state.stock === "out") list = list.filter((p) => p.inSoock === false);

  // sort
  if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
  if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
  if (state.sort === "name-asc")
    list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));

  render(list);
}
// utilities
function capitalize(s) {
  if (!s) return "";
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function escapeHTML(s) {
  if (s == null) return "";
  return String(s).replace(/[&<>"']/g, (c) => {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c];
  });
}

// wire events (outside applyFilters so we only attach once)
applyBtn.addEventListener("click", () => {
  state.category = categorySelect.value;
  state.q = searchInput.value.trim();
  state.min = minPrice.value === "" ? null : Number(minPrice.value);
  state.max = maxPrice.value === "" ? null : Number(maxPrice.value);
  state.stock = stockSelect.value;
  state.sort = sortSelect.value;
  applyFilters();
});
clearBtn.addEventListener("click", () => {
  categorySelect.value = "all";
  searchInput.value = "";
  minPrice.value = "";
  maxPrice.value = "";
  stockSelect.value = "any";
  sortSelect.value = "default";
  state.category = "all";
  state.q = "";
  state.min = null;
  state.max = null;
  state.stock = "any";
  state.sort = "default";
});

// alowiing pressing render
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") applyBtn.click();
});
applyFilters();
