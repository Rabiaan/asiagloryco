// Dataset: name, habitat, image, description
const allFish = [
    { name: 'Trout', habitat: 'Freshwater', img: 'https://placehold.co/300x200?text=Trout', desc: 'Freshwater favorite, mild flavor.' },
    { name: 'Bass', habitat: 'Freshwater', img: 'https://placehold.co/300x200?text=Bass', desc: 'Versatile and tasty.' },
    { name: 'Catfish', habitat: 'Freshwater', img: 'https://placehold.co/300x200?text=Catfish', desc: 'Sweet, firm flesh.' },
    { name: 'Walleye', habitat: 'Freshwater', img: 'https://placehold.co/300x200?text=Walleye', desc: 'Lean, firm fillets.' },
    { name: 'Perch', habitat: 'Freshwater', img: 'https://placehold.co/300x200?text=Perch', desc: 'Mild, flaky texture.' },
    { name: 'Grouper', habitat: 'Saltwater', img: 'https://placehold.co/300x200?text=Grouper', desc: 'Mild, flaky white flesh.' },
    { name: 'Red Snapper', habitat: 'Saltwater', img: 'https://placehold.co/300x200?text=Snapper', desc: 'Slightly sweet, firm texture.' },
    { name: 'Sea Bass', habitat: 'Saltwater', img: 'https://placehold.co/300x200?text=Sea+Bass', desc: 'Delicate, buttery flavor.' },
    { name: 'Flounder', habitat: 'Saltwater', img: 'https://placehold.co/300x200?text=Flounder', desc: 'Lean and mild.' },
    { name: 'Ahi Tuna', habitat: 'Saltwater', img: 'https://placehold.co/300x200?text=Ahi+Tuna', desc: 'Sushi grade.' },
    { name: 'Cod', habitat: 'Saltwater', img: 'https://placehold.co/300x200?text=Cod', desc: 'Premium cod loins.' },
    { name: 'Mackerel', habitat: 'Saltwater', img: 'https://placehold.co/300x200?text=Mackerel', desc: 'Rich in omega-3.' },
    { name: 'Salmon', habitat: 'Mixed', img: 'https://placehold.co/300x200?text=Salmon', desc: 'Rich, oily flavor.' },
    { name: 'Striped Bass', habitat: 'Mixed', img: 'https://placehold.co/300x200?text=Striped+Bass', desc: 'Briny and firm.' },
    { name: 'Steelhead Trout', habitat: 'Mixed', img: 'https://placehold.co/300x200?text=Steelhead', desc: 'Flavorful and versatile.' }
];

function createCard(fish) {
    return `
    <div class="col-md-4">
        <div class="card">
            <img src="${fish.img}" class="card-img-top" alt="${fish.name}">
            <div class="card-body">
                <h5>${fish.name}</h5>
                <p>${fish.desc}</p>
                <span class="badge bg-info text-dark">${fish.habitat}</span>
            </div>
        </div>
    </div>`;
}

function renderGrid(list) {
    const grid = document.getElementById('fishGrid');
    if (!grid) return;
    grid.innerHTML = list.map(createCard).join('');
}

// Simple fuzzy search: case-insensitive includes + Levenshtein distance suggestion
function levenshtein(a, b) {
    a = a.toLowerCase();
    b = b.toLowerCase();
    const matrix = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
    for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
    for (let j = 0; j <= b.length; j++) matrix[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            matrix[i][j] = Math.min(
                matrix[i - 1][j] + 1,
                matrix[i][j - 1] + 1,
                matrix[i - 1][j - 1] + cost
            );
        }
    }
    return matrix[a.length][b.length];
}

function updateSuggestions(query) {
    const box = document.getElementById('searchSuggestions');
    if (!box) return;
    if (!query) { box.classList.remove('show'); box.innerHTML = ''; return; }
    const ranked = allFish
        .map(f => ({ f, score: Math.min(levenshtein(query, f.name), levenshtein(query, f.name.split(' ')[0])) }))
        .sort((a, b) => a.score - b.score)
        .slice(0, 6)
        .map(({ f }) => `<div class="item" data-name="${f.name}">${f.name}</div>`)
        .join('');
    box.innerHTML = ranked;
    box.classList.add('show');
}

function attachSearch() {
    const input = document.getElementById('searchInput');
    const box = document.getElementById('searchSuggestions');
    if (!input || !box) return;

    input.addEventListener('input', () => {
        const q = input.value.trim();
        const filtered = q
            ? allFish.filter(f => f.name.toLowerCase().includes(q.toLowerCase()))
            : allFish;
        renderGrid(filtered);
        updateSuggestions(q);
    });

    box.addEventListener('click', (e) => {
        const item = e.target.closest('.item');
        if (!item) return;
        input.value = item.dataset.name;
        renderGrid(allFish.filter(f => f.name.toLowerCase() === item.dataset.name.toLowerCase()));
        box.classList.remove('show');
    });

    document.addEventListener('click', (e) => {
        if (!box.contains(e.target) && e.target !== input) {
            box.classList.remove('show');
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderGrid(allFish);
    attachSearch();
});


