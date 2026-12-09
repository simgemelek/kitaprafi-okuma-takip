import { useState, useEffect } from 'react';

/**
 * Verileri tarayıcının LocalStorage alanında kalıcı olarak saklayan özel React hook'u.
 * JSON parse/stringify hatalarına karşı güvenli varsayılan değer yönetimi sunar.
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item !== null) {
        return JSON.parse(item);
      }
      return typeof initialValue === 'function' ? initialValue() : initialValue;
    } catch (error) {
      console.warn(`LocalStorage okuma hatası (${key}):`, error);
      return typeof initialValue === 'function' ? initialValue() : initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn(`LocalStorage yazma hatası (${key}):`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
