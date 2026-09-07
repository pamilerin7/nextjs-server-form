import SnippetForm from '@/components/SnippetForm';

export default function SnippetCreatePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6">
      <SnippetForm mode="create" />
    </div>
  );
}