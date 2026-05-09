import { useState, useEffect } from 'react';
import Overlay from './Overlay';
import { useOverlay } from '../../hooks/useOverlay';
import { useApp } from '../../context/AppContext';
import { getWeekLabel } from '../../utils';
import { useLanguage } from '../../i18n/LanguageContext';
import * as db from '../../lib/supabaseService';

export default function LeaderboardOverlay() {
  const { isOpen, close } = useOverlay('leaderboard');
  const { state, userId } = useApp();
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(false);
  const { t } = useLanguage();

  const medals = ['🥇', '🥈', '🥉'];

  useEffect(() => {
    if (!isOpen) return;
    setLoading(true);
    db.fetchLeaderboard(userId)
      .then((rows) => {
        const hasCurrentUser = rows.some((r) => r.isCurrentUser);
        if (!hasCurrentUser && userId) {
          const pd = state.profileData;
          const myEntry = { userId, displayName: pd?.nickname?.trim() || pd?.name || 'You', dept: pd?.dept || '', leaves: state.weeklyData?.leaves ?? 0, isCurrentUser: true };
          const merged = [...rows, myEntry].sort((a, b) => b.leaves - a.leaves);
          setEntries(merged);
        } else { setEntries(rows); }
      })
      .catch(() => {
        const pd = state.profileData;
        setEntries([{ userId, displayName: pd?.nickname?.trim() || pd?.name || 'You', dept: pd?.dept || '', leaves: state.weeklyData?.leaves ?? 0, isCurrentUser: true }]);
      })
      .finally(() => setLoading(false));
  }, [isOpen, userId]);

  return (
    <Overlay open={isOpen} onClose={close}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="handle" />
        <h2 style={{ fontSize: 19, fontWeight: 800, color: 'var(--text)', marginBottom: 3 }}>{t('leaderboard.title')}</h2>
        <p className="lb-week-label">{getWeekLabel()}</p>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text2)', fontSize: 14 }}>{t('leaderboard.loadingRankings')}</div>
        ) : entries.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text2)', fontSize: 14 }}>{t('leaderboard.noEntries')}</div>
        ) : (
          <table className="lb-table">
            <thead>
              <tr>
                <th style={{ width: 32 }} />
                <th>{t('leaderboard.name')}</th>
                <th style={{ textAlign: 'right' }}>{t('leaderboard.thisWeek')}</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((e, i) => (
                <tr key={e.userId || i} className={e.isCurrentUser ? 'lb-you' : ''}>
                  <td style={{ width: 36, fontSize: i < 3 ? 20 : 13, fontWeight: 700, color: 'var(--muted)' }}>
                    {i < 3 ? medals[i] : i + 1}
                  </td>
                  <td>
                    <div style={{ fontWeight: 700, color: 'var(--text)' }}>
                      {e.displayName}
                      {e.isCurrentUser && <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--primary)', marginLeft: 4 }}>{t('leaderboard.you')}</span>}
                    </div>
                    {e.dept && <div style={{ fontSize: 11, color: 'var(--muted)' }}>{e.dept}</div>}
                  </td>
                  <td style={{ textAlign: 'right', fontSize: 15, fontWeight: 800, color: 'var(--primary)', whiteSpace: 'nowrap' }}>{e.leaves} 🍃</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <button type="button" className="btn-ghost" style={{ marginTop: 18, width: '100%' }} onClick={close}>{t('leaderboard.close')}</button>
      </div>
    </Overlay>
  );
}
