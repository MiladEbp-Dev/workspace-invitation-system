import { ref } from 'vue'
import { defineStore } from 'pinia'

type Theme = 'light' | 'dark'

export const useThemeStore = defineStore('theme', () => {

  const theme = ref<Theme>('light')

  function setTheme(value: Theme): void {

    theme.value = value

    document.documentElement.dataset.theme = value

    localStorage.setItem('theme', value)

  }

  function restoreTheme(): void {

    const savedTheme = localStorage.getItem('theme')

    setTheme(savedTheme === 'dark' ? 'dark' : 'light')

  }

  function toggleTheme(): void {

    setTheme(theme.value === 'light' ? 'dark' : 'light')

  }

  return {
    theme,
    setTheme,
    restoreTheme,
    toggleTheme,
  }

})