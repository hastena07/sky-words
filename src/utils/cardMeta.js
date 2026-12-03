// src/utils/cardMeta.js

export const PRIORITIES = [
  { id: 'high', label: 'Высокий', color: '#FF4D4D' },
  { id: 'medium', label: 'Средний', color: '#FFB020' },
  { id: 'low', label: 'Низкий', color: '#06B16E' },
];

export const PRIORITY_LIST = PRIORITIES; 

const STORAGE_KEY = 'kanban_priorities';


const readMap = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
};

const writeMap = (map) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
};


const hashString = (str = '') => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
};

export const getCardPriority = (id) => {
  const map = readMap();
  const saved = map[String(id)];
  if (saved) {
    const found = PRIORITIES.find((p) => p.id === saved);
    if (found) return found;
  }
  
  const hash = hashString(String(id));
  return PRIORITIES[hash % PRIORITIES.length];
};

export const setTaskPriority = (id, priorityId) => {
  const map = readMap();
  if (priorityId) {
    map[String(id)] = priorityId;
  } else {
    delete map[String(id)];
  }
  writeMap(map);
};


let pendingPriority = null;
export const setPendingPriority = (priorityId) => { pendingPriority = priorityId; };
export const consumePendingPriority = () => {
  const p = pendingPriority;
  pendingPriority = null;
  return p;
};