import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav';
import { useLeaves } from '../../hooks/useLeaves';
import { useBackground } from '../../hooks/useBackground';
import { useOverlay } from '../../hooks/useOverlay';

export default function Layout() {
  const { leaves } = useLeaves();
  const { open: openPlantation } = useOverlay('plantation');
  useBackground();

  return (
    <div id="app">
      <header className="topbar">
        <div className="app-name">
          🌿 <span>Shiawase</span>
        </div>
        <button
          type="button"
          className="leaf-btn"
          onClick={openPlantation}
        >
          <span className="lf-icon">🍃</span>
          <span className="lf-count">{leaves}</span>
        </button>
      </header>

      <main>
        <Outlet />
      </main>

      <BottomNav />
    </div>
  );
}
