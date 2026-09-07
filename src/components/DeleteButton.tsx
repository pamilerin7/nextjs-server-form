'use client';

import { useRouter } from 'next/navigation';

const DeleteButton = ({ id }: { id: string }) => {
  const router = useRouter();

  const handleDelete = async () => {
    const confirmed = confirm('Delete this snippet?');
    if (!confirmed) return;

    await fetch(`/api/snippets/${id}`, {
      method: 'DELETE',
    });

    router.push('/snippets');
    router.refresh();
  };

  return (
    <button
      onClick={handleDelete}
      className="text-sm text-red-400 hover:text-red-300 font-medium"
    >
      Delete
    </button>
  );
};

export default DeleteButton;