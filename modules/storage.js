const STORAGE_KEY = 'tasks_danielsolis';

/**
 * Devuelve el arreglo de tareas guardado en localStorage.
 * Si no hay nada guardado, retorna un arreglo vacío.
 * @returns {Array<{id: number, text: string, done: boolean}>}
 */
export function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * @param {Array<{id: number, text: string, done: boolean}>} tasks
 */
export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}