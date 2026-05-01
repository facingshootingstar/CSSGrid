// CSSGrid — Grid Layout Generator
function update() {
    const cols = Math.min(12, Math.max(1, +document.getElementById('cols').value));
    const rows = Math.min(12, Math.max(1, +document.getElementById('rows').value));
    const gap = +document.getElementById('gap').value;
    const colSize = document.getElementById('col-size').value;
    const rowSize = document.getElementById('row-size').value;
    const items = Math.min(24, Math.max(1, +document.getElementById('items').value));

    const grid = document.getElementById('grid-preview');
    grid.style.gridTemplateColumns = `repeat(${cols}, ${colSize})`;
    grid.style.gridTemplateRows = `repeat(${rows}, ${rowSize})`;
    grid.style.gap = `${gap}px`;

    grid.innerHTML = Array.from({length: items}, (_, i) => `<div class="grid-item">${i + 1}</div>`).join('');

    const css = `.container {
  display: grid;
  grid-template-columns: repeat(${cols}, ${colSize});
  grid-template-rows: repeat(${rows}, ${rowSize});
  gap: ${gap}px;
}

.item {
  /* Your item styles */
}`;

    document.getElementById('code-output').textContent = css;
}

function copyCode() {
    navigator.clipboard.writeText(document.getElementById('code-output').textContent);
}

document.addEventListener('DOMContentLoaded', update);
