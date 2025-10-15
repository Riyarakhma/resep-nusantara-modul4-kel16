// src/components/home/FeaturedMinumanSection.jsx
import { Clock, Star, Coffee } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

export default function FeaturedMinumanSection({ featuredMinuman }) {
  const [visibleMinuman, setVisibleMinuman] = useState(new Set());
  const [editIndex, setEditIndex] = useState(null);
  const [editedName, setEditedName] = useState('');
  const [ratings, setRatings] = useState({});
  const [reviews, setReviews] = useState({});
  const [favorites, setFavorites] = useState(new Set());
  const minumanRefs = useRef([]);

  useEffect(() => {
    const observerMinuman = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            setTimeout(() => {
              setVisibleMinuman((prev) => new Set(prev).add(index));
            }, index * 250);
          }
        });
      },
      { threshold: 0.1 }
    );

    minumanRefs.current.forEach((ref, index) => {
      if (ref) {
        ref.dataset.index = index;
        observerMinuman.observe(ref);
      }
    });

    return () => observerMinuman.disconnect();
  }, []);

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const newSet = new Set(prev);
      newSet.has(id) ? newSet.delete(id) : newSet.add(id);
      return newSet;
    });
  };

  const handleRating = (id, value) => {
    setRatings((prev) => ({ ...prev, [id]: value }));
  };

  const handleReviewChange = (id, value) => {
    setReviews((prev) => ({ ...prev, [id]: value }));
  };

  const handleEdit = (index, currentName) => {
    setEditIndex(index);
    setEditedName(currentName);
  };

  const handleSaveEdit = (recipe) => {
    recipe.name = editedName;
    setEditIndex(null);
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-6 md:mb-8">
        <h2 className="text-xl md:text-3xl font-bold text-slate-800">
          Resep Minuman
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
        {featuredMinuman.map((recipe, index) => (
          <div
            key={recipe.id}
            ref={(el) => (minumanRefs.current[index] = el)}
            className={`group transform transition-all duration-700 ${
              visibleMinuman.has(index)
                ? 'translate-y-0 opacity-100'
                : 'translate-y-8 opacity-0'
            }`}
          >
            <div className="relative bg-white/15 backdrop-blur-xl border border-white/25 rounded-2xl overflow-hidden shadow-lg hover:shadow-indigo-500/15 transition-all duration-500 group-hover:scale-105 group-hover:bg-white/20">
              <div className="flex">
                {/* Gambar Minuman */}
                <div className="h-28 w-28 md:h-48 md:w-48 flex-shrink-0 overflow-hidden">
                  <img
                    src={recipe.image_url}
                    alt={recipe.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Detail Minuman */}
                <div className="relative z-10 p-4 md:p-6 flex-1 flex flex-col justify-center">
                  {/* Edit / Nama */}
                  {editIndex === index ? (
                    <div className="mb-3">
                      <input
                        value={editedName}
                        onChange={(e) => setEditedName(e.target.value)}
                        className="border border-slate-300 rounded-lg p-1 w-full"
                      />
                      <button
                        onClick={() => handleSaveEdit(recipe)}
                        className="text-sm text-blue-600 mt-1"
                      >
                        Simpan
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-slate-800 text-base md:text-lg line-clamp-2">
                        {recipe.name}
                      </h3>
                      <button
                        onClick={() => handleEdit(index, recipe.name)}
                        className="text-xs text-blue-500 hover:underline"
                      >
                        Edit
                      </button>
                    </div>
                  )}

                  {/* Rating */}
                  <div className="flex items-center space-x-1 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        onClick={() => handleRating(recipe.id, star)}
                        className={`w-4 h-4 cursor-pointer ${
                          (ratings[recipe.id] || 0) >= star
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Review */}
                  <textarea
                    placeholder="Tulis ulasan..."
                    value={reviews[recipe.id] || ''}
                    onChange={(e) => handleReviewChange(recipe.id, e.target.value)}
                    className="w-full p-2 text-sm border border-slate-300 rounded-lg mb-3"
                  />

                  {/* Favorite */}
                  <button
                    onClick={() => toggleFavorite(recipe.id)}
                    className={`px-3 py-1 text-sm rounded-lg ${
                      favorites.has(recipe.id)
                        ? 'bg-red-500 text-white'
                        : 'bg-gray-200 text-slate-700'
                    }`}
                  >
                    {favorites.has(recipe.id)
                      ? '❤️ Favorit'
                      : '🤍 Tambah Favorit'}
                  </button>

                  {/* Info bahan & langkah */}
                  <div className="flex items-center justify-between text-xs mt-3 text-slate-600">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{recipe.ingredients.length} bahan</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Coffee className="w-3 h-3" />
                      <span>{recipe.steps.length} langkah</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
