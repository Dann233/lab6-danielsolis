

import { loadTasks, saveTasks } from './storage.js';

let tasks = loadTasks();

/**
 * @returns {number}
 */
function generateId() {
  return Date.now();
}

/**
 * @returns {Array<{id: number, text: string, done: boolean}>}
 */
export function getTasks() {
  return [...tasks];
}

/**
 * @param {string} text
 * @returns {{id: number, text: string, done: boolean}} La tarea creada
 */
export function addTask(text) {
  const task = { id: generateId(), text, done: false };
  tasks.push(task);
  saveTasks(tasks);
  return task;
}

/**
 * @param {number} id
 * @returns {{id: number, text: string, done: boolean} | undefined}
 */
export function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return undefined;
  task.done = !task.done;
  saveTasks(tasks);
  return task;
}

/**
 * @param {number} id
 */
export function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks(tasks);
}

/**
 * @returns {number}
 */
export function getPendingCount() {
  return tasks.filter(t => !t.done).length;
}