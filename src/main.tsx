import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './styles/design-system.css'
import './styles/components.css'
import './styles/app.css'
import './styles/pages.css'
import { App } from './app/App'
import { PreferencesProvider, bootstrapTheme } from './app/preferences'
import { ToastProvider } from './app/toast'
import { CommandPaletteProvider } from './app/CommandPalette'
import { I18nProvider } from './app/i18n'
import { ErrorBoundary } from './app/ErrorBoundary'

// Apply the stored theme synchronously to avoid a flash of the wrong colours.
bootstrapTheme()

// HashRouter is deliberate: it deep-links correctly on any static host
// (including GitHub Pages) with zero server rewrite config. See README.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <HashRouter>
        <I18nProvider>
          <PreferencesProvider>
            <ToastProvider>
              <CommandPaletteProvider>
                <App />
              </CommandPaletteProvider>
            </ToastProvider>
          </PreferencesProvider>
        </I18nProvider>
      </HashRouter>
    </ErrorBoundary>
  </StrictMode>,
)
