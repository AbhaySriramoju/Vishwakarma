import { useEffect, useRef } from 'react';
import { Heart, Users, Church, Store, Search, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const categoriesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (heroRef.current) {
      gsap.fromTo(
        heroRef.current.children,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
        }
      );
    }

    if (categoriesRef.current) {
      gsap.fromTo(
        categoriesRef.current.children,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: categoriesRef.current,
            start: 'top 80%',
          },
        }
      );
    }
  }, []);

  const categories = [
    {
      title: 'Find Bride',
      icon: Heart,
      description: 'Discover your perfect life partner',
      gradient: 'from-rose-400 to-pink-600',
    },
    {
      title: 'Find Groom',
      icon: Users,
      description: 'Connect with eligible grooms',
      gradient: 'from-blue-400 to-indigo-600',
    },
    {
      title: 'Purohits',
      icon: Church,
      description: 'Expert priests for your ceremonies',
      gradient: 'from-amber-400 to-orange-600',
    },
    {
      title: 'Wedding Stores',
      icon: Store,
      description: 'Premium wedding collections',
      gradient: 'from-purple-400 to-purple-600',
    },
  ];

  return (
    <div id="home" className="min-h-screen">
      <div className="relative overflow-hidden bg-gradient-to-br from-cream-50 via-amber-50 to-rose-50 h-screen">
        {/* Replaced SVG decorative background with responsive 3-image collage */}
        <div className="absolute inset-0 -z-10 h-full">
          <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-3 h-full">
            <div className="relative h-full w-full">
              <img
                src="/assets/images/wedding01.jpg"
                alt=""
                loading="lazy"
                aria-hidden="true"
                className="w-full h-full object-cover object-[50%_50%]"
              />
            </div>

            <div className="relative h-full w-full hidden md:block">
              <img
                src="/assets/images/wedding02.png.jpg"
                alt=""
                loading="lazy"
                aria-hidden="true"
                className="w-full h-full object-cover object-[50%_40%]"
              />
            </div>

            <div className="relative h-full w-full">
              <img
                src="/assets/images/Sacred.png"
                alt=""
                loading="lazy"
                aria-hidden="true"
                className="w-full h-full object-cover object-[50%_55%]"
              />
            </div>
          </div>

          {/* subtle dark overlay for contrast */}
          <div className="absolute inset-0 bg-black/55 backdrop-blur-sm" aria-hidden="true" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 h-full flex items-center">
          <div ref={heroRef} className="text-center space-y-6 sm:space-y-8 w-full">
            <div className="inline-flex items-center space-x-2 px-3 sm:px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-amber-200">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-amber-600" />
              <span className="text-xs sm:text-sm font-medium text-amber-100">
                Trusted by thousands of families
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight px-4 sm:px-0">
              Where Sacred Bonds
              <br />
              <span className="text-amber-200">Begin Forever</span>
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-amber-100 max-w-3xl mx-auto leading-relaxed px-4 sm:px-0">
              Connect with your soulmate through a platform built on tradition,
              trust, and timeless Indian values
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-4 px-4 sm:px-0">
              <button className="group w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-amber-500 to-rose-600 text-white rounded-full font-semibold text-base sm:text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2">
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Find Your Match</span>
              </button>
            </div>

          </div>
        </div>
      </div>

      <div className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4 px-4 sm:px-0">
              Explore Our Services
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4 sm:px-0">
              Everything you need for your perfect wedding journey
            </p>
          </div>

          <div
            ref={categoriesRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          >
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <div
                  key={index}
                  className="group relative bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer overflow-hidden border border-gray-100"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  />

                  <div className="relative z-10 space-y-3 sm:space-y-4">
                    <div
                      className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br ${category.gradient} rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 group-hover:text-amber-700 transition-colors duration-300">
                      {category.title}
                    </h3>

                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      {category.description}
                    </p>

                    <div className="pt-2">
                      <span className="inline-flex items-center text-amber-600 font-semibold group-hover:gap-2 transition-all duration-300">
                        Explore
                        <span className="inline-block group-hover:translate-x-1 transition-transform duration-300">
                          →
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
