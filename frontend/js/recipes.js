const BASE = 'http://localhost:3000';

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
  // caso Array
  if (Array.isArray(payload)) {
    if (Array.isArray(payload[0]) && (typeof payload[1] === 'number')) {
      return { items: payload[0], total: payload[1] };
    }
    return { items: payload, total: payload.length };
  }

  // caso tenha itens
  if (Array.isArray(payload?.items)) {
    return { items: payload.items, total: payload.total ?? payload.items.length };
  }

  // padronizado
  return { items: [], total: 0 };
}


async function loadRecipes() {
  const page = Number(document.getElementById('list-page').value || 1);
  const limit = Number(document.getElementById('list-limit').value || 10);
  try {
    const data = await http('GET', `/recipes?page=${page}&limit=${limit}`);
    const { items, total } = parseListPayload(data);
    document.getElementById('list-info').textContent = `Total: ${total} | Página: ${page} | Limite: ${limit}`;
    renderTable(items);
  } catch (e) {
    document.getElementById('list-info').textContent = 'Erro: ' + e.message;
  }
}

function renderTable(items) {
  const tbody = document.querySelector('#recipes-table tbody');
  tbody.innerHTML = '';
  items.forEach(r => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${r.id}</td>
      <td>${r.name}</td>
      <td>${r.prepTime}</td>
      <td>${r.approximateCost}</td>
      <td>
        <button data-action="view">Ver</button>
        <button data-action="edit">Editar</button>
        <button data-action="del">Excluir</button>
      </td>
    `;
    tr.querySelector('[data-action="view"]').onclick = () => loadDetail(r.id);
    tr.querySelector('[data-action="edit"]').onclick = () => fillUpdateForm(r);
    tr.querySelector('[data-action="del"]').onclick = async () => {
      try {
        await http('DELETE', `/recipes/${r.id}`);
        document.getElementById('delete-out').textContent = `Excluída: ${r.id}`;
        await loadRecipes();
      } catch (e) {
        document.getElementById('delete-out').textContent = 'Erro: ' + e.message;
      }
    };
    tbody.appendChild(tr);
  });
}

async function loadDetail(id) {
    const targetId = id || Number(document.getElementById('detail-id').value);
    
    if (!targetId) return;
    
    try {
        const data = await http('GET', `/recipes/${targetId}`);
        document.getElementById('detail-out').textContent = JSON.stringify(data, null, 2);
        fillUpdateForm(data);
    } catch (e) {
        document.getElementById('detail-out').textContent = 'Erro: ' + e.message;
    }
}

function fillUpdateForm(r) {
    const f = document.getElementById('form-update');
    f.elements['id'].value = r.id ?? '';
    f.elements['name'].value = r.name ?? '';
    f.elements['prepTime'].value = r.prepTime ?? '';
    f.elements['approximateCost'].value = (typeof r.approximateCost === 'string') ? r.approximateCost : (r.approximateCost ?? '');
}

document.getElementById('btn-load').onclick = loadRecipes;

// Create
document.getElementById('form-create').onsubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    
    const body = {
        name: fd.get('name'),
        prepTime: Number(fd.get('prepTime')),
        approximateCost: parseFloat(fd.get('approximateCost'))
    };

    try {
        const created = await http('POST', '/recipes', body);
        document.getElementById('create-out').textContent = JSON.stringify(created, null, 2);
        e.target.reset();
        await loadRecipes();
    } catch (er) {
        document.getElementById('create-out').textContent = 'Erro: ' + er.message;
    }
};

document.getElementById('form-load').onsubmit = (e) => { e.preventDefault(); loadDetail(); };

// Update
document.getElementById('form-update').onsubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const id = Number(fd.get('id'));
    const body = {
        name: fd.get('name'),
        prepTime: Number(fd.get('prepTime')),
        approximateCost: parseFloat(fd.get('approximateCost'))
  };
    try {
        const updated = await http('PATCH', `/recipes/${id}`, body);
        document.getElementById('update-out').textContent = JSON.stringify(updated, null, 2);
        await loadRecipes();
        await loadDetail(id);
    } catch (er) {
        document.getElementById('update-out').textContent = 'Erro: ' + er.message;
    }
};

loadRecipes();