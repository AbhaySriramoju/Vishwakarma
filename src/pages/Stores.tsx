import { useEffect, useRef, useState } from 'react';
import { MapPin, Star, Phone, ShoppingBag, Sparkles, Filter } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Store {
  id: number;
  name: string;
  category: string;
  location: string;
  rating: number;
  reviews: number;
  phone: string;
  imageGradient: string;
  description: string;
  specialties: string[];
}

export default function Stores() {
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [filteredStores, setFilteredStores] = useState<Store[]>([]);

  const categories = ['All', 'Jewelry', 'Pooja Items', 'Clothing', 'Accessories'];

  const stores: Store[] = [
    {
      id: 1,
      name: 'Tanishq Premium Gold',
      category: 'Jewelry',
      location: 'Andheri, Mumbai',
      rating: 4.9,
      reviews: 523,
      phone: '+91 98765 43220',
      imageGradient: 'from-yellow-200 via-amber-200 to-orange-300',
      description: 'Exquisite gold and diamond jewelry for your special day',
      specialties: ['Bridal Jewelry', 'Diamond Sets', 'Traditional Gold'],
    },
    {
      id: 2,
      name: 'Divine Pooja Essentials',
      category: 'Pooja Items',
      location: 'Malad, Mumbai',
      rating: 4.8,
      reviews: 412,
      phone: '+91 98765 43221',
      imageGradient: 'from-red-200 via-rose-200 to-pink-300',
      description: 'Authentic pooja items and ritual supplies',
      specialties: ['Idols', 'Incense', 'Ritualistic Items'],
    },
    {
      id: 3,
      name: 'Royal Silks & Fabrics',
      category: 'Clothing',
      location: 'Dadar, Mumbai',
      rating: 4.9,
      reviews: 687,
      phone: '+91 98765 43222',
      imageGradient: 'from-purple-200 via-pink-200 to-rose-300',
      description: 'Premium silk sarees and traditional wedding attire',
      specialties: ['Silk Sarees', 'Lehengas', 'Wedding Wear'],
    },
    {
      id: 4,
      name: 'Maharaj Jewelry House',
      category: 'Jewelry',
      location: 'Borivali, Mumbai',
      rating: 4.8,
      reviews: 456,
      phone: '+91 98765 43223',
      imageGradient: 'from-yellow-300 via-orange-200 to-red-200',
      description: 'Traditional and contemporary jewelry designs',
      specialties: ['Kundan Jewelry', 'Pearl Sets', 'Gemstones'],
    },
    {
      id: 5,
      name: 'Sacred Rituals Store',
      category: 'Pooja Items',
      location: 'Bandra, Mumbai',
      rating: 4.7,
      reviews: 334,
      phone: '+91 98765 43224',
      imageGradient: 'from-orange-200 via-yellow-200 to-amber-300',
      description: 'Complete pooja solutions for weddings and ceremonies',
      specialties: ['Mandap Decoration', 'Pooja Kits', 'Flowers'],
    },
    {
      id: 6,
      name: 'Elegance Fashion House',
      category: 'Clothing',
      location: 'Powai, Mumbai',
      rating: 4.9,
      reviews: 598,
      phone: '+91 98765 43225',
      imageGradient: 'from-pink-200 via-rose-200 to-red-300',
      description: 'Modern fusion wear and traditional clothing',
      specialties: ['Designer Lehengas', 'Saree Blouses', 'Bridal Wear'],
    },
    {
      id: 7,
      name: 'Golden Ornaments Studio',
      category: 'Accessories',
      location: 'Thane, Mumbai',
      rating: 4.8,
      reviews: 389,
      phone: '+91 98765 43226',
      imageGradient: 'from-amber-200 via-yellow-200 to-orange-300',
      description: 'Handcrafted ornaments and decorative pieces',
      specialties: ['Temple Jewelry', 'Bangles', 'Hair Accessories'],
    },
    {
      id: 8,
      name: 'Vedic Puja Supplies',
      category: 'Pooja Items',
      location: 'Mulund, Mumbai',
      rating: 4.8,
      reviews: 267,
      phone: '+91 98765 43227',
      imageGradient: 'from-red-300 via-orange-200 to-yellow-200',
      description: 'Authentic Vedic items for all ceremonies',
      specialties: ['Vedic Texts', 'Copper Items', 'Holy Water'],
    },
    {
      id: 9,
      name: 'Bridal Dreams Collection',
      category: 'Clothing',
      location: 'Fort, Mumbai',
      rating: 4.9,
      reviews: 723,
      phone: '+91 98765 43228',
      imageGradient: 'from-rose-200 via-pink-200 to-red-300',
      description: 'Complete bridal wardrobe and styling solutions',
      specialties: ['Bridal Lehengas', 'Wedding Sarees', 'Styling'],
    },
  ];

  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredStores(stores);
    } else {
      setFilteredStores(stores.filter((store) => store.category === selectedCategory));
    }
  }, [selectedCategory]);

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
        }
      );
    }
  }, []);

  useEffect(() => {
    if (cardsRef.current) {
      gsap.fromTo(
        cardsRef.current.children,
        { opacity: 0, scale: 0.85, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: 'back.out(1.5)',
        }
      );
    }
  }, [filteredStores]);

  useEffect(() => {
    if (bannerRef.current) {
      gsap.fromTo(
        bannerRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
        }
      );

      gsap.to(bannerRef.current, {
        yPercent: -20,
        scrollTrigger: {
          trigger: bannerRef.current,
          start: 'top center',
          scrub: 1,
        },
      });
    }
  }, []);

  return (
    <div  className="min-h-screen bg-gradient-to-br from-cream-50 via-amber-50 to-white">
      <div className="pt-20 pb-12">
        <div ref={headerRef} className="text-center space-y-6 mb-16 px-4">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-amber-200">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span className="text-sm font-medium text-amber-900">Premium Collections</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 leading-tight">
            Discover Exquisite
            <span className="block bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">
              Wedding Collections
            </span>
          </h1>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Handpicked premium stores for jewelry, pooja items, and wedding attire
          </p>
        </div>

        <div
          ref={bannerRef}
          className="relative h-80 mb-12 mx-4 md:mx-8 rounded-3xl overflow-hidden shadow-2xl"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-amber-400 via-rose-400 to-orange-400 opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center p-8">
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">
                Celebrate in Style
              </h2>
              <p className="text-xl text-white/90 max-w-2xl">
                Explore our curated collection of premium wedding stores
              </p>
              <button className="mt-6 px-8 py-3 bg-white text-amber-600 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300">
                Explore All
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <div className="flex items-center space-x-3 mb-6">
            <Filter className="w-5 h-5 text-amber-600" />
            <h2 className="text-2xl font-serif font-bold text-gray-900">Filter by Category</h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-amber-500 to-rose-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-amber-500 hover:shadow-md'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredStores.map((store) => (
            <div
              key={store.id}
              className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
            >
              <div className="relative h-56 overflow-hidden">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${store.imageGradient} group-hover:scale-110 transition-transform duration-700`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-4 py-2 rounded-full shadow-lg">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="font-bold text-gray-900">{store.rating}</span>
                    <span className="text-xs text-gray-600">({store.reviews})</span>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-amber-700 transition-colors duration-300">
                    {store.name}
                  </h3>
                  <p className="text-sm text-gray-600">{store.description}</p>
                </div>

                <div className="space-y-2">
                  <span className="inline-block px-3 py-1 bg-amber-50 text-amber-700 text-xs font-semibold rounded-full border border-amber-200">
                    {store.category}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <MapPin className="w-4 h-4 text-amber-600 flex-shrink-0" />
                    <span className="text-sm">{store.location}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Phone className="w-4 h-4 text-amber-600 flex-shrink-0" />
                    <span className="text-sm">{store.phone}</span>
                  </div>
                </div>

                <div className="pt-2 space-y-2">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Specialties</p>
                  <div className="flex flex-wrap gap-2">
                    {store.specialties.map((specialty, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-amber-100/50 text-amber-800 text-xs rounded-md"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-amber-500 to-rose-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2">
                  <ShoppingBag className="w-5 h-5" />
                  <span>Visit Store</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredStores.length === 0 && (
          <div className="text-center py-20">
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-amber-400 to-rose-600 rounded-full flex items-center justify-center mb-6 opacity-50">
              <ShoppingBag className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">
              No Stores Found
            </h3>
            <p className="text-gray-600">Try selecting a different category</p>
          </div>
        )}
      </div>
    </div>
  );
}
