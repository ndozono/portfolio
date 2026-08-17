import { Modal, Segmented, Switch } from '../ui'
import { usePreferences } from '../../app/preferences'
import type { Density, ThemeChoice } from '../../app/preferences'
import { useI18n } from '../../app/i18n'
import type { Locale } from '../../app/i18n'

/** The full accessibility & appearance settings surface, shown in a dialog. */
export function PreferencesPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { prefs, set, reset } = usePreferences()
  const { t, locale, setLocale } = useI18n()

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={t('prefs.title')}
      description={t('prefs.desc')}
      footer={
        <>
          <button className="btn btn--ghost btn--sm" onClick={reset}>
            {t('common.reset')}
          </button>
          <button className="btn btn--primary btn--sm" onClick={onClose}>
            {t('common.done')}
          </button>
        </>
      }
    >
      <div className="prefs">
        <div className="prefs__row">
          <span className="prefs__label">{t('prefs.language')}</span>
          <Segmented<Locale>
            label={t('prefs.language')}
            value={locale}
            onChange={setLocale}
            options={[
              { value: 'en', label: 'English' },
              { value: 'ja', label: '日本語' },
            ]}
          />
        </div>
        <div className="prefs__row">
          <span className="prefs__label">{t('prefs.theme')}</span>
          <Segmented<ThemeChoice>
            label={t('prefs.theme')}
            value={prefs.theme}
            onChange={(v) => set('theme', v)}
            options={[
              { value: 'light', label: t('prefs.themeLight') },
              { value: 'dark', label: t('prefs.themeDark') },
              { value: 'system', label: t('prefs.themeSystem') },
            ]}
          />
        </div>
        <div className="prefs__row">
          <span className="prefs__label">{t('prefs.density')}</span>
          <Segmented<Density>
            label={t('prefs.density')}
            value={prefs.density}
            onChange={(v) => set('density', v)}
            options={[
              { value: 'compact', label: t('prefs.densityCompact') },
              { value: 'comfortable', label: t('prefs.densityComfortable') },
              { value: 'large', label: t('prefs.densityLarge') },
            ]}
          />
        </div>
        <hr className="prefs__sep" />
        <Switch label={t('prefs.reducedMotion')} checked={prefs.reducedMotion} onChange={(v) => set('reducedMotion', v)} />
        <Switch label={t('prefs.highContrast')} checked={prefs.highContrast} onChange={(v) => set('highContrast', v)} />
        <Switch label={t('prefs.keyboardHints')} checked={prefs.keyboardHints} onChange={(v) => set('keyboardHints', v)} />
      </div>
    </Modal>
  )
}
