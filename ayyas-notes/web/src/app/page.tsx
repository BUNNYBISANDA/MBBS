import Link from 'next/link';
import Shell from '@/components/Shell';
import SearchBox from '@/components/SearchBox';
import HomeExtras from '@/components/HomeExtras';
import { getShell } from '@/lib/shell';

export default async function Home() {
  const { cats, counts } = await getShell();
  const depts = cats.filter(c => !c.parent_id);
  return (
    <Shell hideSearch>
      <div className="hero">
        <h1>What do you want to revise?</h1>
        <div className="bigsearch"><SearchBox big /></div>
      </div>
      <HomeExtras />
      <h2 className="sect">Departments</h2>
      <div className="maps">
        {depts.map(d => {
          const n = counts[d.id] ?? 0;
          return n ? (
            <Link key={d.id} href={`/c/${d.slug}`} className="cardx"><h3>{d.name}</h3><p>{n} cards and maps</p></Link>
          ) : (
            <div key={d.id} className="cardx soon"><h3>{d.name}</h3><p>Coming soon</p></div>
          );
        })}
      </div>
    </Shell>
  );
}
