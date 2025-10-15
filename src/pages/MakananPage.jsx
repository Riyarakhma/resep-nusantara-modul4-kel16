import { ResepMakanan } from '../data/makanan';
import FeaturedMakananSection from '../components/home/FeaturedMakananSection';

export default function MakananPage() {
  const allMakanan = Object.values(ResepMakanan.resep);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-yellow-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 space-y-12 md:space-y-16">
        <FeaturedMakananSection featuredMakanan={allMakanan} />
      </main>
    </div>
  );
}
