import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import DeleteButton from '@/components/DeleteButton';

type Params = {
  params: Promise<{ id: string }>;
};

export default async function SnippetDetailPage({ params }: Params) {
  const { id } = await params;

  const snippet = await prisma.snippet.findUnique({
    where: { id },
  });

  if (!snippet) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-950 p-6">
      <div className="max-w-3xl mx-auto">
        <Link href="/snippets" className="text-sm text-slate-400 hover:text-white transition-colors">
          ← Back to snippets
        </Link>

        <div className="mt-4 bg-slate-800 border border-slate-700 rounded-2xl p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-white">{snippet.name}</h1>
              <p className="text-slate-400 mt-1">{snippet.description}</p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <Link
                href={`/snippets/${snippet.id}/edit`}
                className="text-sm text-emerald-400 hover:text-emerald-300 font-medium"
              >
                Edit
              </Link>
              <DeleteButton id={snippet.id} />
            </div>
          </div>

          <pre className="mt-6 bg-slate-900 border border-slate-700 rounded-lg p-4 overflow-x-auto">
            <code className="text-sm text-slate-200 font-mono">{snippet.code}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}