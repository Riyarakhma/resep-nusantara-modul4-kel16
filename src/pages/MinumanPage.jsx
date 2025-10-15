// src/pages/MinumanPage.jsx
import { ResepMinuman } from '../data/minuman';
import FeaturedMinumanSection from '../components/home/FeaturedMinumanSection';

export default function MinumanPage() {
  const allMinuman = Object.values(ResepMinuman.resep);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 space-y-12 md:space-y-16">
        <FeaturedMinumanSection featuredMinuman={allMinuman} />
      </main>
    </div>
  );
}
