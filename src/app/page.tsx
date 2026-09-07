import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center gap-4">
      <h1 className="text-5xl font-extrabold tracking-tight text-gray-900">
        Snippets
      </h1>
      <p className="text-lg text-gray-500 max-w-md">
        A place to save, organize, and revisit your favorite pieces of code.
      </p>
      <div className="mt-4 flex gap-3">
        <Link
          href="/snippets"
          className="inline-block rounded-full bg-slate-800 px-6 py-3 text-white font-medium shadow-sm hover:bg-slate-900 transition-colors"
        >
          View Snippets
        </Link>
        <Link
          href="/snippets/new"
          className="inline-block rounded-full bg-blue-600 px-6 py-3 text-white font-medium shadow-sm hover:bg-blue-700 transition-colors"
        >
          + Create a new snippet
        </Link>
      </div>
    </div>
  );
}