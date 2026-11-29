import request from './api.js';

// API ждёт { login, name, password }, где login — это email
export async function register(email, name, password) {
  const payload = { login: email, name, password };

  const data = await request('/user', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (data?.user?.token) {
    localStorage.setItem('token', data.user.token);
    return data.user;
  }
  // если токена нет — значит, регистрация не удалась
  throw new Error(data?.error || data?.message || 'Не удалось зарегистрироваться');
}

export async function login(loginValue, password) {
  const payload = { login: loginValue, password };

  const data = await request('/user/login', {
    method: 'POST',
    headers: { 'Content-Type': '' },
    body: JSON.stringify(payload),
  });

  if (data?.user?.token) {
    localStorage.setItem('token', data.user.token);
    return data.user;
  }
  throw new Error(data?.error || data?.message || 'Не удалось войти');
}

export function logout() {
  localStorage.removeItem('token');
}

export function getToken() {
  return localStorage.getItem('token');
}