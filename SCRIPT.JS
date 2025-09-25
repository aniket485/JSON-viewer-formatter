const input = document.getElementById('input');
const viewer = document.getElementById('viewer');
const formatBtn = document.getElementById('formatBtn');
const clearBtn = document.getElementById('clearBtn');

function createCollapsibleNode(key, value) {
  const container = document.createElement('div');
  if (typeof value === 'object' && value !== null) {
    const summary = document.createElement('div');
    summary.textContent = key ? key + ': { }' : '{ }';
    summary.style.cursor = 'pointer';
    summary.style.fontWeight = 'bold';
    container.appendChild(summary);

    const children = document.createElement('div');
    children.style.marginLeft = '20px';
    for (let k in value) {
      children.appendChild(createCollapsibleNode(k, value[k]));
    }
    container.appendChild(children);

    summary.addEventListener('click', () => {
      children.style.display = children.style.display === 'none' ? '' : 'none';
    });
  } else {
    const leaf = document.createElement('div');
    leaf.textContent = key ? `${key}: ${value}` : value;
    container.appendChild(leaf);
  }
  return container;
}

function renderJSON(json) {
  viewer.innerHTML = '';
  const rootNode = createCollapsibleNode('', json);
  viewer.appendChild(rootNode);
}

formatBtn.addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) {
    viewer.innerHTML = '<div class="error">Please enter JSON text to format.</div>';
    return;
  }
  try {
    const parsed = JSON.parse(text);
    input.value = JSON.stringify(parsed, null, 2);
    renderJSON(parsed);
  } catch (e) {
    viewer.innerHTML = `<div class="error">Invalid JSON: ${e.message}</div>`;
  }
});

clearBtn.addEventListener('click', () => {
  input.value = '';
  viewer.innerHTML = '';
});
