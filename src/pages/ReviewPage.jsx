import { useState } from "react";

export default function ReviewPage() {
  const [reports, setReports] = useState([
    { id: 1, title: "Langkah 1", content: "Masukkan bahan.", author: "Asep" },
  ]);
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState({ title: "", content: "" });

  const startEdit = (r) => {
    setEditingId(r.id);
    setDraft(r);
  };

  const saveEdit = () => {
    setReports((prev) => prev.map((r) => (r.id === editingId ? draft : r)));
    setEditingId(null);
  };

  const deleteReport = (id) =>
    setReports((prev) => prev.filter((r) => r.id !== id));

  const addReport = () => {
    const newR = { id: Date.now(), title: "", content: "", author: "You" };
    setReports([newR, ...reports]);
    setEditingId(newR.id);
    setDraft(newR);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Review Page (CRUD Demo)</h2>

      <button
        onClick={addReport}
        className="px-3 py-2 mb-4 rounded bg-green-600 text-white"
      >
        Tambah Laporan
      </button>

      {reports.map((r) => (
        <div
          key={r.id}
          className="border border-gray-300 rounded p-4 mb-3 bg-white shadow-sm"
        >
          {editingId === r.id ? (
            <>
              <input
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                placeholder="Judul"
                className="border p-2 w-full mb-2 rounded"
              />
              <textarea
                value={draft.content}
                onChange={(e) => setDraft({ ...draft, content: e.target.value })}
                placeholder="Isi laporan"
                rows={3}
                className="border p-2 w-full mb-2 rounded"
              />
              <button
                onClick={saveEdit}
                className="px-3 py-1 bg-blue-600 text-white rounded mr-2"
              >
                Simpan
              </button>
              <button
                onClick={() => setEditingId(null)}
                className="px-3 py-1 border rounded"
              >
                Batal
              </button>
            </>
          ) : (
            <>
              <h3 className="font-semibold text-lg">{r.title || "(Tanpa Judul)"}</h3>
              <p className="mb-2">{r.content}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(r)}
                  className="px-2 py-1 border rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteReport(r.id)}
                  className="px-2 py-1 border text-red-600 rounded"
                >
                  Hapus
                </button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
