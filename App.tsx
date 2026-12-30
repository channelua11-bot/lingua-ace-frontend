import { Header } from '@/components/Header';
import { Drawer } from '@/components/Drawer';
import { LoginModal } from '@/components/LoginModal';
import { ProModal } from '@/components/ProModal';
import { MainScreen } from '@/components/MainScreen';
import { useAppState } from '@/state/useAppState';
import type { ViewKey } from '@/components/DrawerViews';
import { DrawerViews } from '@/components/DrawerViews';

function Aurora() {
  return (
    <div className="aurora-bg" aria-hidden>
      <div className="aurora-blob blob-violet animate-blob-slow" style={{ width: 480, height: 480, top: '-6%', left: '-8%' }} />
      <div className="aurora-blob blob-cyan animate-blob-slower" style={{ width: 420, height: 420, top: '20%', right: '-10%' }} />
      <div className="aurora-blob blob-mint animate-blob-slow" style={{ width: 380, height: 380, bottom: '-8%', left: '12%' }} />
      <div className="aurora-blob blob-peach animate-blob-slower" style={{ width: 340, height: 340, bottom: '10%', right: '8%' }} />
      <div className="aurora-blob blob-rose animate-blob-slow" style={{ width: 300, height: 300, top: '45%', left: '40%' }} />
    </div>
  );
}

export default function App() {
  const app = useAppState();
  const drawerView = app.drawerView;

  return (
    <div className="min-h-screen font-body">
      <Aurora />
      <Header app={app} onMenu={() => app.setDrawerOpen(true)} />
      <MainScreen app={app} />
      <Drawer
        open={app.drawerOpen}
        onClose={() => app.setDrawerOpen(false)}
        app={app}
        onOpenView={(v: ViewKey) => app.openDrawerView(v)}
      />
      {drawerView && (
        <DrawerViews
          view={drawerView}
          onClose={() => app.openDrawerView(null)}
          app={app}
        />
      )}
      <LoginModal open={app.loginOpen} onClose={() => app.setLoginOpen(false)} app={app} />
      <ProModal open={app.proOpen} onClose={() => app.setProOpen(false)} app={app} />
    </div>
  );
}
