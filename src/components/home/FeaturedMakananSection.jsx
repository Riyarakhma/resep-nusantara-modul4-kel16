import { Clock, Star, ChefHat, Edit3, Heart } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function FeaturedMakananSection({ featuredMakanan, onNavigate }) {
  const [makananList, setMakananList] = useState(
    featuredMakanan.map((m) => ({
      ...m,
      isFavorite: false,
      reviews: [],
      editing: false,
      editedName: m.name,
      rating: 4.8,
    }))
  );

  const [visibleMakanan, setVisibleMakanan] = useState(new Set());
  const makananRefs = useRef([]);
  const [newReview, setNewReview] = useState("");

  useEffect(() => {
    const observerMakanan = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = parseInt(entry.target.dataset.index);
          setTimeout(() => {
            setVisibleMakanan((prev) => new Set(prev).add(index));
          }, index * 200);
        }
      });
    }, { threshold: 0.1 });

    makananRefs.current.forEach((ref, index) => {
      if (ref) {
        ref.dataset.index = index;
        observerMakanan.observe(ref);
      }
    });

    return () => observerMakanan.disconnect();
  }, []);

  const toggleFavorite = (id) => {
    setMakananList((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, isFavorite: !m.isFavorite } : m
      )
    );
  };

  const toggleEdit = (id) => {
    setMakananList((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, editing: !m.editing } : m
      )
    );
  };

  const saveEdit = (id) => {
    setMakananList((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, name: m.editedName, editing: false } : m
      )
    );
  };

  const handleRatingChange = (id, value) => {
    setMakananList((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, rating: value } : m
      )
    );
  };

  const addReview = (id) => {
    if (!newReview.trim()) return;
    setMakananList((prev) =>
      prev.map((m) =>
        m.id === id
          ? { ...m, reviews: [...m.reviews, newReview] }
          : m
      )
    );
    setNewReview("");
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-6 md:mb-8">
        <h2 className="text-xl md:text-3xl font-bold text-slate-800">
          Resep Makanan
        </h2>
        <button
          onClick={() => onNavigate && onNavigate("makanan")}
          className="text-slate-500 hover:text-slate-600 font-medium text-xs md:text-sm transition-colors duration-200 hover:underline"
        >
          Lihat Semua
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
        {makananList.map((makanan, index) => (
          <div
            key={makanan.id}
            ref={(el) => (makananRefs.current[index] = el)}
            className={`group relative transform transition-all duration-700 ${
              visibleMakanan.has(index)
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            } bg-white rounded-2xl shadow-md p-4 hover:shadow-xl`}
          >
            {/* Gambar */}
            <img
              src={makanan.image_url}
              alt={makanan.name}
              className="rounded-xl mb-3 w-full h-48 object-cover"
            />

            {/* Tombol edit dan favorite di pojok kanan atas */}
            <div className="absolute top-3 right-3 flex space-x-2">
              <button onClick={() => toggleEdit(makanan.id)}>
                <Edit3 className="w-5 h-5 text-blue-500 hover:text-blue-700" />
              </button>
              <button onClick={() => toggleFavorite(makanan.id)}>
                <Heart
                  className={`w-5 h-5 ${
                    makanan.isFavorite ? "text-red-500 fill-red-500" : "text-gray-400"
                  }`}
                />
              </button>
            </div>

            {/* Nama makanan (editable) */}
            {makanan.editing ? (
              <div className="mb-3">
                <input
                  value={makanan.editedName}
                  onChange={(e) =>
                    setMakananList((prev) =>
                      prev.map((m) =>
                        m.id === makanan.id
                          ? { ...m, editedName: e.target.value }
                          : m
                      )
                    )
                  }
                  className="border rounded-lg px-2 py-1 w-full"
                />
                <button
                  onClick={() => saveEdit(makanan.id)}
                  className="text-xs text-white bg-blue-600 px-3 py-1 mt-1 rounded-md"
                >
                  Simpan
                </button>
              </div>
            ) : (
              <h3 className="font-semibold text-lg mb-2">{makanan.name}</h3>
            )}

            {/* Rating */}
            <div className="flex items-center mb-2">
              <Star className="w-4 h-4 text-yellow-400 mr-1" />
              <input
                type="number"
                step="0.1"
                min="0"
                max="5"
                value={makanan.rating}
                onChange={(e) =>
                  handleRatingChange(makanan.id, parseFloat(e.target.value))
                }
                className="border rounded-md px-2 py-1 text-sm w-16"
              />
            </div>

            {/* Info bahan & langkah */}
            <p className="text-sm text-gray-500 mb-2">
              {makanan.ingredients.length} bahan • {makanan.steps.length} langkah
            </p>

            {/* Input & daftar review */}
            <input
              type="text"
              placeholder="Tulis review..."
              value={newReview}
              onChange={(e) => setNewReview(e.target.value)}
              className="border rounded-lg px-2 py-1 w-full text-sm mb-2"
            />
            <button
              onClick={() => addReview(makanan.id)}
              className="bg-blue-600 text-white text-xs px-3 py-1 rounded-md"
            >
              Tambah Review
            </button>

            {makanan.reviews.length > 0 && (
              <div className="mt-2 text-sm text-gray-700 space-y-1">
                {makanan.reviews.map((r, i) => (
                  <p key={i}>💬 {r}</p>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
