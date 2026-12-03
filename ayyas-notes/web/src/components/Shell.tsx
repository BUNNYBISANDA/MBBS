import NavFrame from './NavFrame';
import SearchBox from './SearchBox';
import { BottomNav } from './SideContent';
import { getShell } from '@/lib/shell';

// Page chrome: sidebar (264px on laptop/iPad landscape, drawer below), top bar with search, bottom nav on phones.
export default async function Shell({ children, q = '', status, activeCatId, wide, hideSearch }: { children: React.ReactNode; q?: string; status?: React.ReactNode; activeCatId?: string | null; wide?: boolean; hideSearch?: boolean }) {
  const { cats, counts, email } = await getShell();
  return (
    <div className="app">
      <a className="skip" href="#main">Skip to content</a>
      <NavFrame cats={cats} counts={counts} email={email} activeCatId={activeCatId} search={hideSearch ? null : <SearchBox initial={q} />} status={status}>
        <main id="main" className={`content${wide ? ' wide' : ''}`}>{children}</main>
      </NavFrame>
      <BottomNav />
    </div>
  );
}
