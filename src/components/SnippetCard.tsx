import Link from 'next/link';

type Snippet = {
  id: string;
  name: string;
  description: string;
  code: string;
};

const SnippetCard = ({ snippet }: { snippet: Snippet }) => {
  return (
    <Link
      href={`/snippets/${snippet.id}`}
      className="block bg-slate-800 border border-slate-700 rounded-xl p-5 hover:border-emerald-500 transition-colors"
    >
      <h3 className="text-lg font-semibold text-white">{snippet.name}</h3>
      <p className="text-sm text-slate-400 mt-1 line-clamp-2">
        {snippet.description}
      </p>
    </Link>
  );
};

export default SnippetCard;