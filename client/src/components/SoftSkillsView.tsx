import { getSoftSkills } from '../data/soft-skills';
import { useLocale, useT } from '../i18n/LocaleContext';
import styles from './PersonalSkillsView.module.css';

export default function SoftSkillsView() {
  const { locale } = useLocale();
  const t = useT();
  const skills = getSoftSkills(locale);

  return (
    <div className={styles.wrap}>
      <p className={styles.intro}>{t('softSkillsIntro')}</p>
      <ul className={styles.list}>
        {skills.map((skill) => (
          <li key={skill.id} className={styles.card}>
            <header className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>{skill.title}</h2>
              <p className={styles.cardDesc}>{skill.description}</p>
            </header>
            {skill.experiences.length > 0 ? (
              <ul className={styles.experiences}>
                {skill.experiences.map((exp, i) => (
                  <li key={`${skill.id}-${i}`} className={styles.experience}>
                    <div className={styles.expHead}>
                      <h3 className={styles.expTitle}>{exp.title}</h3>
                      <span className={styles.expPeriod}>{exp.period}</span>
                    </div>
                    <p className={styles.expContext}>{exp.context}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.empty}>{t('softSkillsEmptyExperience')}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
