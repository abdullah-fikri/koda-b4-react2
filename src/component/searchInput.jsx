/**
 *
 * @param {Object} props - Component props
 * @param {(event: React.FormEvent<HTMLFormElement>) => void} props.onSubmit 
 * @returns
 */
export function Input({ onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="flex gap-2 mt-5 mb-3">
      <input
        type="text"
        name="pencarian" 
        placeholder="Cari karakter..."
        className="w-full p-3 rounded-xl border border-white focus:outline-none text-white"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-blue-600 text-white rounded-lg"
      >
        search
      </button>
    </form>
  )
}
