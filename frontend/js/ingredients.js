const BASE = 'http://localhost:3000';
let currentRecipeId = null;

// fetchApi
async function http(method, path, body) {
    const res = await fetch(BASE + path, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined
    });
    
    if (!res.ok) throw new Error('HTTP ' + res.status + ' ' + res.statusText + ' | ' + await res.text());
    
    const ct = res.headers.get('content-type') || '';
    return ct.includes('application/json') ? res.json() : res.text();
}

function parseListPayload(payload) {
    if (Array.isArray(payload)) return { items: payload[0] || [], total: payload[1] || 0 };
  
    if (Array.isArray(payload?.items)) return { items: payload.items, total: payload.total ?? payload.items.length };
    
    return { items: Array.isArray(payload) ? payload : [], total: Array.isArray(payload) ? payload.length : 0 };
}

async function loadRecipesIntoSelect() {
    const page = Number(document.getElementById('rec-page').value || 1);
    const limit = Number(document.getElementById('rec-limit').value || 10);
  
    try {
        const data = await http('GET', `/recipes?page=${page}&limit=${limit}`);
        const { items, total } = parseListPayload(data);
        const sel = document.getElementById('recipe-select');
    
        sel.innerHTML = '';
    
        items.forEach(r => {
            const opt = document.createElement('option');
            opt.value = r.id;
            opt.textContent = `#${r.id} - ${r.name}`;
            sel.appendChild(opt);
        });

        document.getElementById('rec-info').textContent = `Receitas carregadas: ${items.length} / Total: ${total}`;
    } catch (e) {
        document.getElementById('rec-info').textContent = 'Erro: ' + e.message;
    }
}

function setCurrentRecipe(id) {
    currentRecipeId = id;
    document.getElementById('current-recipe').textContent = id ? String(id) : '—';
}

async function loadIngredients() {
    if (!currentRecipeId) return;
    
    const page = Number(document.getElementById('ing-page').value || 1);
    const limit = Number(document.getElementById('ing-limit').value || 10);
    
    try {
        const data = await http('GET', `/recipes/${currentRecipeId}/ingredients?page=${page}&limit=${limit}`);
        const { items, total } = parseListPayload(data);
        const ul = document.getElementById('ing-list');
        ul.innerHTML = '';
        items.forEach(ing => {
        
        const li = document.createElement('li');
        li.textContent = `#${ing.id} ${ing.name} `;
        const btn = document.createElement('button');
        btn.textContent = 'Excluir';
        btn.onclick = async () => {
        
        try {
            await http('DELETE', `/recipes/${currentRecipeId}/ingredients/${ing.id}`);
            await loadIngredients();
        } catch (e) {
            document.getElementById('ing-out').textContent = 'Erro: ' + e.message;
        }
      };
        li.appendChild(btn);
        ul.appendChild(li);
    });
        document.getElementById('ing-info').textContent = `Ingredientes: ${items.length} / Total: ${total}`;
    } catch (e) {
        document.getElementById('ing-info').textContent = 'Erro: ' + e.message;
    }
}

document.getElementById('btn-load-recipes').onclick = loadRecipesIntoSelect;

document.getElementById('btn-use-recipe').onclick = () => {
    const sel = document.getElementById('recipe-select');
    const id = Number(sel.value);
    if (id) {
        setCurrentRecipe(id);
        loadIngredients();
    }
};
document.getElementById('btn-load-ingredients').onclick = loadIngredients;

document.getElementById('form-add-ing').onsubmit = async (e) => {
    e.preventDefault();
    if (!currentRecipeId) {
        document.getElementById('ing-out').textContent = 'Escolha uma receita primeiro.';
        return;
    }
    const fd = new FormData(e.target);
    const name = fd.get('name');
    try {
        const created = await http('POST', `/recipes/${currentRecipeId}/ingredients`, { name });
        document.getElementById('ing-out').textContent = JSON.stringify(created, null, 2);
        e.target.reset();
        
        await loadIngredients();
    } catch (er) {
        document.getElementById('ing-out').textContent = 'Erro: ' + er.message;
  }
};

loadRecipesIntoSelect();
