import { useState } from 'react';
import { EXERCISES } from '../../data';
import { useApp } from '../../context/AppContext';
import { useOverlay } from '../../hooks/useOverlay';
import { useLanguage } from '../../i18n/LanguageContext';

export default function Activities() {
  const [filter, setFilter] = useState('all');
  const { dispatch } = useApp();
  const { open: openExercise } = useOverlay('exercise');
  const { t, lang } = useLanguage();

  const filters = t('activities.filters');

  // Localize exercises
  const localizedExercises = EXERCISES.map((ex) => {
    if (lang === 'en') return ex;
    const tr = t(`exercises.${ex.id}`);
    return typeof tr === 'object' ? { ...ex, ...tr } : ex;
  });

  const list = filter === 'all' ? localizedExercises : localizedExercises.filter((e) => e.tags.includes(filter));

  const handleOpenEx = (ex) => {
    dispatch({ type: 'SET_CURRENT_EX', payload: ex });
    openExercise();
  };

  return (
    <section className="page">
      <h1 className="pg-title">{t('activities.title')}</h1>
      <p className="pg-sub">{t('activities.subtitle')}</p>

      <div className="filter-bar">
        {filters.map((f) => (
          <div
            key={f.id}
            className={`chip ${filter === f.id ? 'on' : ''}`}
            onClick={() => setFilter(f.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setFilter(f.id)}
          >
            {f.label}
          </div>
        ))}
      </div>

      <div>
        {list.map((ex) => (
          <div
            key={ex.id}
            className="ex-card"
            onClick={() => handleOpenEx(ex)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleOpenEx(ex)}
          >
            <div className="ex-icon">{ex.icon}</div>
            <div className="ex-body">
              <h4>{ex.title}</h4>
              <p>{ex.desc}</p>
              <div className="ex-tags">
                {ex.tags.slice(0, 2).map((tg) => (
                  <span key={tg} className="ex-tag">
                    {t(`tagLabels.${tg}`) || tg}
                  </span>
                ))}
              </div>
            </div>
            <div className="ex-leaves">🍃 {ex.leaves}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
