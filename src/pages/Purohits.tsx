import { useEffect, useRef, useState } from 'react';
import { Star, MapPin, Phone, Calendar, Sparkles, Filter } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Purohit {
  id: number;
  name: string;
  specialization: string[];
  experience: string;
  rating: number;
  reviews: number;
  location: string;
  phone: string;
  imageGradient: string;
  poojas: string[];
}

export default function Purohits() {
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [selectedPooja, setSelectedPooja] = useState<string>('All');
  const [filteredPurohits, setFilteredPurohits] = useState<Purohit[]>([]);

  const poojaTypes = [
    'All',
    'Satyanarayana Pooja',
    'Gruhapravesham',
    'Wedding Rituals',
    'Upanayanam',
    'Navagraha Pooja',
    'Lakshmi Pooja',
  ];

  const purohits: Purohit[] = [
    {
      id: 1,
      name: 'Pandit Rajesh Sharma',
      specialization: ['Wedding Rituals', 'Gruhapravesham', 'Satyanarayana Pooja'],
      experience: '25 Years',
      rating: 4.9,
      reviews: 342,
      location: 'Andheri, Mumbai',
      phone: '+91 98765 43210',
      imageGradient: 'from-amber-400 to-orange-600',
      poojas: ['Wedding Rituals', 'Gruhapravesham', 'Satyanarayana Pooja'],
    },
    {
      id: 2,
      name: 'Pandit Vishwanath Iyer',
      specialization: ['Satyanarayana Pooja', 'Navagraha Pooja', 'Lakshmi Pooja'],
      experience: '30 Years',
      rating: 5.0,
      reviews: 478,
      location: 'Malad, Mumbai',
      phone: '+91 98765 43211',
      imageGradient: 'from-rose-400 to-red-600',
      poojas: ['Satyanarayana Pooja', 'Navagraha Pooja', 'Lakshmi Pooja'],
    },
    {
      id: 3,
      name: 'Pandit Ganesh Bhatt',
      specialization: ['Wedding Rituals', 'Upanayanam', 'Gruhapravesham'],
      experience: '20 Years',
      rating: 4.8,
      reviews: 256,
      location: 'Borivali, Mumbai',
      phone: '+91 98765 43212',
      imageGradient: 'from-purple-400 to-purple-700',
      poojas: ['Wedding Rituals', 'Upanayanam', 'Gruhapravesham'],
    },
    {
      id: 4,
      name: 'Pandit Ramakrishna Acharya',
      specialization: ['Satyanarayana Pooja', 'Lakshmi Pooja', 'Navagraha Pooja'],
      experience: '28 Years',
      rating: 4.9,
      reviews: 389,
      location: 'Dadar, Mumbai',
      phone: '+91 98765 43213',
      imageGradient: 'from-green-400 to-emerald-600',
      poojas: ['Satyanarayana Pooja', 'Lakshmi Pooja', 'Navagraha Pooja'],
    },
    {
      id: 5,
      name: 'Pandit Madhav Joshi',
      specialization: ['Wedding Rituals', 'Upanayanam', 'Satyanarayana Pooja'],
      experience: '22 Years',
      rating: 4.7,
      reviews: 198,
      location: 'Bandra, Mumbai',
      phone: '+91 98765 43214',
      imageGradient: 'from-blue-400 to-blue-700',
      poojas: ['Wedding Rituals', 'Upanayanam', 'Satyanarayana Pooja'],
    },
    {
      id: 6,
      name: 'Pandit Srinivas Rao',
      specialization: ['Gruhapravesham', 'Navagraha Pooja', 'Lakshmi Pooja'],
      experience: '18 Years',
      rating: 4.8,
      reviews: 234,
      location: 'Powai, Mumbai',
      phone: '+91 98765 43215',
      imageGradient: 'from-yellow-400 to-amber-600',
      poojas: ['Gruhapravesham', 'Navagraha Pooja', 'Lakshmi Pooja'],
    },
  ];

  useEffect(() => {
    if (selectedPooja === 'All') {
      setFilteredPurohits(purohits);
    } else {
      setFilteredPurohits(
        purohits.filter((purohit) => purohit.poojas.includes(selectedPooja))
      );
    }
  }, [selectedPooja]);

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
        { opacity: 0, scale: 0.9, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'back.out(1.2)',
        }
      );
    }
  }, [filteredPurohits]);

  return (
    <div  className="min-h-screen bg-gradient-to-br from-cream-50 via-white to-amber-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className="text-center space-y-6 mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-amber-200">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span className="text-sm font-medium text-amber-900">Expert Purohits</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 leading-tight">
            Find Your Perfect
            <span className="block bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">
              Religious Guide
            </span>
          </h1>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Connect with experienced and knowledgeable purohits for all your sacred
            ceremonies and religious rituals
          </p>
        </div>

        <div className="mb-12">
          <div className="flex items-center space-x-3 mb-6">
            <Filter className="w-5 h-5 text-amber-600" />
            <h2 className="text-2xl font-serif font-bold text-gray-900">
              Filter by Pooja Type
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {poojaTypes.map((pooja) => (
              <button
                key={pooja}
                onClick={() => setSelectedPooja(pooja)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedPooja === pooja
                    ? 'bg-gradient-to-r from-amber-500 to-rose-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-amber-500 hover:shadow-md'
                }`}
              >
                {pooja}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredPurohits.map((purohit) => (
            <div
              key={purohit.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
            >
              <div
                className={`h-48 bg-gradient-to-br ${purohit.imageGradient} relative overflow-hidden`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white mb-1">
                    {purohit.name}
                  </h3>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(purohit.rating)
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-white text-sm font-medium">
                      {purohit.rating} ({purohit.reviews} reviews)
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    Specialization
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {purohit.specialization.map((spec, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-amber-50 text-amber-700 text-xs font-medium rounded-full border border-amber-200"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Calendar className="w-4 h-4 text-amber-600 flex-shrink-0" />
                    <span className="text-sm">{purohit.experience} Experience</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <MapPin className="w-4 h-4 text-amber-600 flex-shrink-0" />
                    <span className="text-sm">{purohit.location}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Phone className="w-4 h-4 text-amber-600 flex-shrink-0" />
                    <span className="text-sm">{purohit.phone}</span>
                  </div>
                </div>

                <button className="w-full px-6 py-3 bg-gradient-to-r from-amber-500 to-rose-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300">
                  Book Consultation
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredPurohits.length === 0 && (
          <div className="text-center py-20">
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-amber-400 to-rose-600 rounded-full flex items-center justify-center mb-6 opacity-50">
              <Filter className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">
              No Purohits Found
            </h3>
            <p className="text-gray-600">
              Try selecting a different pooja type to see available purohits
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
