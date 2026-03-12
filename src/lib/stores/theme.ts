import { writable } from 'svelte/store';
import { browser } from '$app/environment';

function createThemeStore() {
  const initial = browser
    ? (localStorage.getItem('theme') || 'light')
    : 'light';

  const { subscribe, set, update } = writable<'light' | 'dark'>(initial as 'light' | 'dark');

  if (browser) {
    subscribe((value) => {
      localStorage.setItem('theme', value);
      document.documentElement.setAttribute('data-theme', value);
    });
  }

  return {
    subscribe,
    toggle: () => update((t) => (t === 'light' ? 'dark' : 'light')),
    set,
  };
}

export const theme = createThemeStore();
