import { useEffect, useRef, useState } from 'react';
import { ChevronRight, HelpCircle, Heart, Sparkles, Calendar, MapPin, User } from 'lucide-react';
import gsap from 'gsap';

export default function Register() {
  const containerRef = useRef<HTMLDivElement>(null);
  const helpButtonRef = useRef<HTMLButtonElement>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [showHelp, setShowHelp] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dob: '',
    gender: '',
    height: '',
    religion: '',
    caste: '',
    city: '',
    occupation: '',
    income: '',
    mothertongue: '',
    horoscope: '',
    expectations: '',
    interests: '',
  });

  const steps = [
    {
      title: 'Personal Information',
      description: 'Tell us about yourself',
      icon: User,
      fields: ['firstName', 'lastName', 'email', 'phone'],
    },
    {
      title: 'Horoscope Details',
      description: 'Share your astrological information',
      icon: Calendar,
      fields: ['dob', 'horoscope', 'mothertongue'],
    },
    {
      title: 'Preferences',
      description: 'What are you looking for?',
      icon: Heart,
      fields: ['gender', 'expectations', 'interests'],
    },
    {
      title: 'Additional Details',
      description: 'Complete your profile',
      icon: MapPin,
      fields: ['city', 'occupation', 'income'],
    },
  ];

  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: 'power3.out' }
      );
    }
  }, []);

  useEffect(() => {
    const floatingAnimation = () => {
      if (helpButtonRef.current) {
        gsap.to(helpButtonRef.current, {
          y: -10,
          duration: 2,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
      }
    };
    floatingAnimation();
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Registration submitted:', formData);
  };

  const CurrentIcon = steps[currentStep].icon;

  const progressPercentage = ((currentStep + 1) / steps.length) * 100;

  return (
    <div  className="min-h-screen bg-gradient-to-br from-cream-50 via-white to-amber-50 py-12 px-4">
      <div
        ref={containerRef}
        className="max-w-2xl mx-auto"
      >
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-amber-200">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span className="text-sm font-medium text-amber-900">Join Our Community</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 leading-tight">
            Create Your
            <span className="block bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">
              Perfect Profile
            </span>
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Begin your journey to finding your soulmate
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100">
          <div className="mb-12">
            <div className="flex items-center justify-between mb-8">
              {steps.map((step, index) => (
                <div key={index} className="flex items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                      index === currentStep
                        ? 'bg-gradient-to-r from-amber-500 to-rose-600 text-white scale-110 shadow-lg'
                        : index < currentStep
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {index < currentStep ? '✓' : index + 1}
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`flex-1 h-1 mx-2 rounded-full transition-all duration-300 ${
                        index < currentStep
                          ? 'bg-gradient-to-r from-amber-500 to-rose-600'
                          : 'bg-gray-300'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-500 to-rose-600 h-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          <div className="mb-8 text-center space-y-3">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-amber-200 to-rose-200 rounded-2xl flex items-center justify-center">
              <CurrentIcon className="w-8 h-8 text-amber-700" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-gray-900">
              {steps[currentStep].title}
            </h2>
            <p className="text-gray-600">{steps[currentStep].description}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {currentStep === 0 && (
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="relative">
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="peer w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none transition-all duration-300 placeholder-transparent bg-white/50 backdrop-blur-sm"
                      placeholder="First Name"
                    />
                    <label className="absolute left-4 -top-2.5 bg-white px-2 text-sm font-medium text-gray-600 transition-all duration-300 peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-amber-600">
                      First Name
                    </label>
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="peer w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none transition-all duration-300 placeholder-transparent bg-white/50 backdrop-blur-sm"
                      placeholder="Last Name"
                    />
                    <label className="absolute left-4 -top-2.5 bg-white px-2 text-sm font-medium text-gray-600 transition-all duration-300 peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-amber-600">
                      Last Name
                    </label>
                  </div>
                </div>

                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="peer w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none transition-all duration-300 placeholder-transparent bg-white/50 backdrop-blur-sm"
                    placeholder="Email Address"
                  />
                  <label className="absolute left-4 -top-2.5 bg-white px-2 text-sm font-medium text-gray-600 transition-all duration-300 peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-amber-600">
                    Email Address
                  </label>
                </div>

                <div className="relative">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="peer w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none transition-all duration-300 placeholder-transparent bg-white/50 backdrop-blur-sm"
                    placeholder="Phone Number"
                  />
                  <label className="absolute left-4 -top-2.5 bg-white px-2 text-sm font-medium text-gray-600 transition-all duration-300 peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-amber-600">
                    Phone Number
                  </label>
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="relative">
                  <input
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none transition-all duration-300 bg-white/50 backdrop-blur-sm"
                  />
                  <label className="block text-sm font-medium text-gray-600 mb-2">
                    Date of Birth
                  </label>
                </div>

                <div className="relative">
                  <select
                    name="horoscope"
                    value={formData.horoscope}
                    onChange={handleInputChange}
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none transition-all duration-300 bg-white/50 backdrop-blur-sm"
                  >
                    <option value="">Select Your Zodiac Sign</option>
                    <option value="aries">Aries</option>
                    <option value="taurus">Taurus</option>
                    <option value="gemini">Gemini</option>
                    <option value="cancer">Cancer</option>
                    <option value="leo">Leo</option>
                    <option value="virgo">Virgo</option>
                    <option value="libra">Libra</option>
                    <option value="scorpio">Scorpio</option>
                    <option value="sagittarius">Sagittarius</option>
                    <option value="capricorn">Capricorn</option>
                    <option value="aquarius">Aquarius</option>
                    <option value="pisces">Pisces</option>
                  </select>
                </div>

                <div className="relative">
                  <select
                    name="mothertongue"
                    value={formData.mothertongue}
                    onChange={handleInputChange}
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none transition-all duration-300 bg-white/50 backdrop-blur-sm"
                  >
                    <option value="">Select Mother Tongue</option>
                    <option value="hindi">Hindi</option>
                    <option value="marathi">Marathi</option>
                    <option value="gujarati">Gujarati</option>
                    <option value="tamil">Tamil</option>
                    <option value="telugu">Telugu</option>
                    <option value="kannada">Kannada</option>
                    <option value="english">English</option>
                  </select>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-3">
                    Looking For
                  </label>
                  <div className="space-y-2">
                    {['Bride', 'Groom', 'Either'].map((option) => (
                      <label key={option} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-amber-50 transition-colors">
                        <input
                          type="radio"
                          name="gender"
                          value={option.toLowerCase()}
                          checked={formData.gender === option.toLowerCase()}
                          onChange={handleInputChange}
                          className="w-4 h-4 accent-amber-600"
                        />
                        <span className="text-gray-700">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <textarea
                    name="expectations"
                    value={formData.expectations}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none transition-all duration-300 placeholder-gray-400 bg-white/50 backdrop-blur-sm resize-none"
                    placeholder="Tell us about your expectations..."
                  />
                </div>

                <div className="relative">
                  <textarea
                    name="interests"
                    value={formData.interests}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none transition-all duration-300 placeholder-gray-400 bg-white/50 backdrop-blur-sm resize-none"
                    placeholder="Share your hobbies and interests..."
                  />
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="relative">
                  <select
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none transition-all duration-300 bg-white/50 backdrop-blur-sm"
                  >
                    <option value="">Select Your City</option>
                    <option value="mumbai">Mumbai</option>
                    <option value="delhi">Delhi</option>
                    <option value="bangalore">Bangalore</option>
                    <option value="hyderabad">Hyderabad</option>
                    <option value="pune">Pune</option>
                    <option value="kolkata">Kolkata</option>
                  </select>
                </div>

                <div className="relative">
                  <select
                    name="occupation"
                    value={formData.occupation}
                    onChange={handleInputChange}
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none transition-all duration-300 bg-white/50 backdrop-blur-sm"
                  >
                    <option value="">Select Your Occupation</option>
                    <option value="engineer">Engineer</option>
                    <option value="doctor">Doctor</option>
                    <option value="lawyer">Lawyer</option>
                    <option value="business">Business</option>
                    <option value="student">Student</option>
                    <option value="homemaker">Homemaker</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="relative">
                  <select
                    name="income"
                    value={formData.income}
                    onChange={handleInputChange}
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none transition-all duration-300 bg-white/50 backdrop-blur-sm"
                  >
                    <option value="">Select Annual Income</option>
                    <option value="below25">Below 25 Lakhs</option>
                    <option value="25-50">25-50 Lakhs</option>
                    <option value="50-75">50-75 Lakhs</option>
                    <option value="75-100">75-100 Lakhs</option>
                    <option value="above100">Above 100 Lakhs</option>
                  </select>
                </div>
              </div>
            )}

            <div className="flex gap-4 pt-8">
              <button
                type="button"
                onClick={handlePrev}
                disabled={currentStep === 0}
                className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
              >
                Previous
              </button>

              {currentStep === steps.length - 1 ? (
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-amber-500 to-rose-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <span>Complete Registration</span>
                  <Heart className="w-5 h-5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-amber-500 to-rose-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <span>Next</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <button
        ref={helpButtonRef}
        onClick={() => setShowHelp(!showHelp)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-br from-amber-500 to-rose-600 text-white rounded-full shadow-2xl hover:shadow-2xl flex items-center justify-center transition-all duration-300 z-40"
      >
        <HelpCircle className="w-8 h-8" />
      </button>

      {showHelp && (
        <div className="fixed bottom-28 right-8 w-72 bg-white rounded-2xl shadow-2xl p-6 border border-gray-100 z-40 animate-in">
          <h3 className="text-lg font-bold text-gray-900 mb-2">Need Help?</h3>
          <p className="text-gray-600 text-sm mb-4">
            Our support team is here to assist you in creating your perfect profile.
          </p>
          <div className="space-y-2 text-sm">
            <p>📞 Call: +91 98765 43210</p>
            <p>📧 Email: support@vivahbandhan.com</p>
            <p>⏰ Available: 9 AM - 6 PM IST</p>
          </div>
        </div>
      )}
    </div>
  );
}
