
import { getTasks, addTask, toggleTask, deleteTask, getPendingCount } from './task.js';

const taskInput  = document.getElementById('task-input');
const addBtn     = document.getElementById('add-btn');
const taskList   = document.getElementById('task-list');
const counter    = document.getElementById('counter');
const errorMsg   = document.getElementById('error-msg');
const emptyState = document.getElementById('empty-state');


/**
 * @param {{id: number, text: string, done: boolean}} task
 * @returns {HTMLLIElement}
 */
function createTaskElement(task) {
  const li = document.createElement('li');
  li.classList.add('task-item');
  if (task.done) li.classList.add('done');
  li.dataset.id = task.id;

  li.innerHTML = `
    <input
      type="checkbox"
      class="task-check"
      ${task.done ? 'checked' : ''}
      aria-label="Marcar tarea como completada"
    />
    <span class="task-text">${escapeHtml(task.text)}</span>
    <button class="btn-delete" aria-label="Eliminar tarea">✕</button>
  `;

  return li;
}

/**
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderList() {
  taskList.innerHTML = '';
  getTasks().forEach(task => taskList.appendChild(createTaskElement(task)));
  updateCounter();
  updateEmptyState();
}

function updateCounter() {
  const pending = getPendingCount();
  counter.textContent = pending === 1 ? '1 tarea pendiente' : `${pending} tareas pendientes`;
}

function updateEmptyState() {
  emptyState.classList.toggle('hidden', getTasks().length > 0);
}


function showError() {
  errorMsg.classList.remove('hidden');
  taskInput.focus();
}

function hideError() {
  errorMsg.classList.add('hidden');
}


function handleAdd() {
  const text = taskInput.value.trim();
  if (text === '') { showError(); return; }
  hideError();
  addTask(text);
  taskInput.value = '';
  taskInput.focus();
  renderList();
}


function handleListClick(e) {
  const li = e.target.closest('.task-item');
  if (!li) return; 

  const id = Number(li.dataset.id);

  if (e.target.classList.contains('task-check')) {
    toggleTask(id);
    li.classList.toggle('done', e.target.checked);
    updateCounter();
  }

  if (e.target.classList.contains('btn-delete')) {
    deleteTask(id);
    renderList();
  }
}


export function initUI() {
  taskList.addEventListener('click', handleListClick);

  addBtn.addEventListener('click', handleAdd);

  taskInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') handleAdd();
  });

  taskInput.addEventListener('input', () => {
    if (taskInput.value.trim() !== '') hideError();
  });

  renderList();
}