import type { Locale } from '../i18n/ui';
import styles from './DayNightToggle.module.css';

interface Props {
  locale: Locale;
  onChange: (locale: Locale) => void;
  labelFr: string;
  labelEn: string;
  ariaLabel: string;
}

export default function LanguageToggle({ locale, onChange, labelFr, labelEn, ariaLabel }: Props) {
  return (
    <div className={styles.langToggle} role="group" aria-label={ariaLabel}>
      <button
        type="button"
        className={`${styles.langBtn} ${locale === 'en' ? styles.langActive : ''}`}
        onClick={() => onChange('en')}
        aria-pressed={locale === 'en'}
      >
        {labelEn}
      </button>
      <button
        type="button"
        className={`${styles.langBtn} ${locale === 'fr' ? styles.langActive : ''}`}
        onClick={() => onChange('fr')}
        aria-pressed={locale === 'fr'}
      >
        {labelFr}
      </button>
    </div>
  );
}
