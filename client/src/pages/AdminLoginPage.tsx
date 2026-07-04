import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../api';
import LanguageToggle from '../components/LanguageToggle';
import { useLocale } from '../i18n/LocaleContext';
import styles from './AdminLoginPage.module.css';

export default function AdminLoginPage() {
  const { locale, setLocale, t } = useLocale();
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(password);
      navigate('/admin');
    } catch (err) {
      setError(err instanceof Error ? err.message : t('adminLoginError'));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.langWrap}>
        <LanguageToggle
          locale={locale}
          onChange={setLocale}
          labelFr={t('langFr')}
          labelEn={t('langEn')}
          ariaLabel={t('langToggle')}
        />
      </div>
      <form className={styles.form} onSubmit={handleSubmit}>
        <h1 className={styles.title}>{t('adminLoginTitle')}</h1>
        <p className={styles.subtitle}>{t('adminLoginSubtitle')}</p>
        {error && <p className={styles.error}>{error}</p>}
        <label className={styles.label}>
          {t('adminPassword')}
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={styles.input}
            autoFocus
            required
          />
        </label>
        <button type="submit" className={styles.btn} disabled={loading}>
          {loading ? t('adminConnecting') : t('adminConnect')}
        </button>
      </form>
    </div>
  );
}
