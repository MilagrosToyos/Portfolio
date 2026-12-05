// Tipografías autoalojadas (solo el subconjunto latino: no se piden a Google Fonts)
import '@fontsource/nunito/latin-400.css'
import '@fontsource/nunito/latin-600.css'
import '@fontsource/nunito/latin-700.css'
import '@fontsource/nunito/latin-800.css'
import '@fontsource/m-plus-rounded-1c/latin-500.css'
import '@fontsource/m-plus-rounded-1c/latin-700.css'
import '@fontsource/m-plus-rounded-1c/latin-800.css'

import './assets/styles/tokens.css'
import './assets/styles/base.css'
import './assets/styles/animations.css'

import { createApp } from 'vue'
import App from './App.vue'
import { useTheme } from './composables/useTheme'

// Inicializa el tema antes de montar (aplica data-theme y escucha cambios del sistema).
useTheme()

createApp(App).mount('#app')
