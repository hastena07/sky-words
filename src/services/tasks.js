import request from './api.js';

export async function getTasks() {
  const data = await request('/kanban');
  return Array.isArray(data?.tasks) ? data.tasks : [];
}

export async function getTask(id) {
  const data = await request(`/kanban/${id}`);
  return data?.task ?? null;
}

export async function createTask(task) {
  const data = await request('/kanban', {
    method: 'POST',
    headers: { 'Content-Type': '' },
    body: JSON.stringify(task),
  });
  return Array.isArray(data?.tasks) ? data.tasks : [];
}

export async function updateTask(id, task) {
  const data = await request(`/kanban/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': '' },
    body: JSON.stringify(task),
  });
  return Array.isArray(data?.tasks) ? data.tasks : [];
}

export async function deleteTask(id) {
  const data = await request(`/kanban/${id}`, {
    method: 'DELETE',
  });
  return Array.isArray(data?.tasks) ? data.tasks : [];
}