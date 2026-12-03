import Shell from '@/components/Shell';
import { CategoryTree } from '@/components/SideContent';
import { getShell } from '@/lib/shell';

export default async function Browse() {
  const { cats, counts } = await getShell();
  return (
    <Shell>
      <div className="page-h"><h1>Browse</h1></div>
      <div className="rows" style={{ padding: 8 }}><CategoryTree cats={cats} counts={counts} /></div>
    </Shell>
  );
}
