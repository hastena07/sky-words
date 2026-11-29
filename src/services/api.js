const BASE_URL = 'https://wedev-api.sky.pro/api';

const SERVER_ERROR_TEXT = 'Произошла ошибка на сервере, попробуйте позже';
const NETWORK_ERROR_TEXT = 'Ошибка сети. Проверьте подключение и попробуйте снова';

async function request(path = '', options = {}) {
  const token = localStorage.getItem('token');
  const headers = { ...options.headers };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, { ...options, headers });
  } catch {
    throw new Error(NETWORK_ERROR_TEXT);
  }

  if (response.status >= 500) {
    if (import.meta.env.DEV) {
      console.error(`[API] ${options.method || 'GET'} ${path} → ${response.status}`);
    }
    throw new Error(SERVER_ERROR_TEXT);
  }

  let data = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('json')) {
    data = await response.json().catch(() => null);
  } else {
    await response.text().catch(() => null);
  }

  if (!response.ok) {
    
    if (response.status === 401 && token) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (!path.startsWith('/user')) {
        window.location.assign('/login');
      }
    }

    const message =
      data?.error ||
      data?.message ||
      (response.status === 400 || response.status === 401
        ? 'Неверный логин или пароль'
        : `Ошибка ${response.status}. Попробуйте ещё раз`);
    throw new Error(message);
  }

  return data ?? {};
}

export default request;