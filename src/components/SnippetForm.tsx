'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

type SnippetFormProps = {
  mode: 'create' | 'edit';
  snippetId?: string;
  initialValues?: {
    name: string;
    description: string;
    code: string;
  };
};

const SnippetForm = ({ mode, snippetId, initialValues }: SnippetFormProps) => {
  const router = useRouter();
  const [name, setName] = useState(initialValues?.name ?? '');
  const [description, setDescription] = useState(initialValues?.description ?? '');
  const [code, setCode] = useState(initialValues?.code ?? '');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const url = mode === 'create' ? '/api/snippets' : `/api/snippets/${snippetId}`;
    const method = mode === 'create' ? 'POST' : 'PUT';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description, code }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? 'Something went wrong');
        return;
      }

      const snippet = await res.json();

      router.push(`/snippets/${snippet.id}`);
      router.refresh();
    } catch (err) {
      console.error(err);
      setError('Something went wrong. Check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-lg bg-slate-800 border border-slate-700 rounded-2xl shadow-md p-8"
    >
      <h3 className="text-2xl font-bold text-white mb-1">
        {mode === 'create' ? 'Create a Snippet' : 'Edit Snippet'}
      </h3>
      <p className="text-sm text-slate-400 mb-6">
        Fill in the details below to save your snippet.
      </p>

      {error && (
        <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm p-3">
          {error}
        </div>
      )}

      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-300" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="border border-slate-600 bg-slate-900 text-white rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-300" htmlFor="description">
            Description
          </label>
          <input
            id="description"
            name="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className="border border-slate-600 bg-slate-900 text-white rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-300" htmlFor="code">
            Code
          </label>
          <textarea
            id="code"
            name="code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
            rows={6}
            className="border border-slate-600 bg-slate-900 text-white rounded-lg p-2.5 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 rounded-lg bg-emerald-600 text-white font-medium p-2.5 hover:bg-emerald-700 transition-colors disabled:opacity-50"
        >
          {isSubmitting ? 'Saving...' : mode === 'create' ? 'Create' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
};

export default SnippetForm;