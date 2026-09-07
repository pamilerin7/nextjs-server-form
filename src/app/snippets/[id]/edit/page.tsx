import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import SnippetForm from '@/components/SnippetForm';

type Params = {
  params: Promise<{ id: string }>;
};

export default async function SnippetEditPage({ params }: Params) {
  const { id } = await params;

  const snippet = await prisma.snippet.findUnique({
    where: { id },
  });

  if (!snippet) {
    notFound();
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6">
      <SnippetForm
        mode="edit"
        snippetId={snippet.id}
        initialValues={{
          name: snippet.name,
          description: snippet.description,
          code: snippet.code,
        }}
      />
    </div>
  );
}