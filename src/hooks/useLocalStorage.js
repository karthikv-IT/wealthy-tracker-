import { useEffect, useState } from 'react';
import { loadFromStorage, saveToStorage } from '../utils/storage';

// Generic hook that keeps a piece of state in sync with localStorage.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => loadFromStorage(key, initialValue));

  useEffect(() => {
    saveToStorage(key, value);
  }, [key, value]);

  return [value, setValue];
}
