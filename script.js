const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const counter = document.getElementById('counter');
const clearBtn = document.getElementById('clear-done');
const filterButtons = document.querySelectorAll('.filter');

let todos = load();
let filter = 'all';

function load() {
  try {
    return JSON.parse(localStorage.getItem('todos')) || [];
  } catch (e) {
    return [];
  }
}

function save() {
  try {
    localStorage.setItem('todos', JSON.stringify(todos));
  } catch (e) { /* storage not available, app still works */ }
}

function render() {
  list.innerHTML = '';
  const visible = todos.filter((t) =>
    filter === 'all' ? true : filter === 'done' ? t.done : !t.done
  );

  visible.forEach((t) => {
    const li = document.createElement('li');
    if (t.done) li.classList.add('done');

    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = t.done;
    box.setAttribute('aria-label', 'Mark "' + t.text + '" as done');
    box.addEventListener('change', () => { t.done = box.checked; save(); render(); });

    const span = document.createElement('span');
    span.textContent = t.text; // textContent avoids injecting HTML

    const del = document.createElement('button');
    del.className = 'del';
    del.textContent = '×';
    del.setAttribute('aria-label', 'Delete "' + t.text + '"');
    del.addEventListener('click', () => {
      todos = todos.filter((x) => x.id !== t.id);
      save(); render();
    });

    li.append(box, span, del);
    list.appendChild(li);
  });

  const left = todos.filter((t) => !t.done).length;
  counter.textContent = left + (left === 1 ? ' task left' : ' tasks left');
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  todos.push({ id: Date.now(), text, done: false });
  input.value = '';
  save(); render();
});

filterButtons.forEach((b) =>
  b.addEventListener('click', () => {
    filter = b.dataset.filter;
    filterButtons.forEach((x) => x.classList.toggle('active', x === b));
    render();
  })
);

clearBtn.addEventListener('click', () => {
  todos = todos.filter((t) => !t.done);
  save(); render();
});

render();
