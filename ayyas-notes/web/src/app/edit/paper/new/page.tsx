import { redirect } from 'next/navigation';
import Shell from '@/components/Shell';
import PaperForm from './PaperForm';
import { getShell } from '@/lib/shell';

export default async function NewPaper({ searchParams }: { searchParams: Promise<{ dept?: string }> }) {
  const { cats, editor } = await getShell();
  if (!editor) redirect('/');
  const { dept } = await searchParams;
  const depts = cats.filter(c => !c.parent_id);
  return (
    <Shell>
      <div style={{ maxWidth: 640 }}>
        <div className="page-h" style={{ marginBottom: 16 }}><h1>Add past paper</h1></div>
        <div className="panel" style={{ padding: 20 }}>
          <PaperForm depts={depts.map(d => ({ id: d.id, name: d.name }))} defaultId={depts.find(d => d.slug === dept)?.id} />
        </div>
      </div>
    </Shell>
  );
}
