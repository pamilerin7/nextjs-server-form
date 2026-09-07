import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import SnippetCard from '@/components/SnippetCard';

export default async function SnippetsPage() {
  const snippets = await prisma.snippet.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="min-h-screen bg-slate-950 p-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-white">Your Snippets</h1>
          <Link
            href="/snippets/new"
            className="rounded-lg bg-emerald-600 text-white font-medium px-4 py-2 hover:bg-emerald-700 transition-colors"
          >
            + New Snippet
          </Link>
        </div>

        {snippets.length === 0 ? (
          <p className="text-slate-400">No snippets yet. Create your first one!</p>
        ) : (
          <div className="grid gap-4">
            {snippets.map((snippet) => (
              <SnippetCard key={snippet.id} snippet={snippet} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}