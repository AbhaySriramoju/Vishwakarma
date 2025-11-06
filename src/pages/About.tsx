import { useEffect, useRef, useState } from "react";
import {
  Award,
  Heart,
  Shield,
  Users,
  Target,
  ArrowRight,
  Star,
  CheckCircle,
  Crown,
  Hammer,
  Compass,
  Wrench,
  Building,
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// Language content
const content = {
  telugu: {
    communityName: "విశ్వకర్మ సమాజం",
    mainTitle: "విశ్వకర్మ",
    subtitle: "దైవిక వారసత్వం",
    description:
      "పవిత్ర విశ్వకర్మ సమాజంలో హృదయాలను కలుపుతూ — దైవిక కళాకారిత్వం శాశ్వత ప్రేమతో కలుస్తుంది. మన పూర్వీకులు నిర్మించిన అద్భుత నిర్మాణాల వలె కాలానికి తట్టుకునే అందమైన వివాహాలను నిర్మిస్తూ, మన వారసత్వాన్ని గౌరవిస్తాము.",
    mantra: "ఓం విశ్వకర్మాయ నమః",
    heritageTitle: "మన దైవిక వారసత్వం",
    missionTitle: "విశ్వకర్మ సమాజ లక్ష్యం",
    valuesTitle: "మన పవిత్ర విలువలు",
    statsTitle: "సామాజిక ప్రాముఖ్యత",
    services: [
      {
        title: "పెర్సనల్ మ్యాచింగ్",
        description:
          "సాంస్కృతిక, వృత్తి మరియు కుటుంబ అగ్రహాలను బట్టి కస్టమ్ మ్యాచింగ్.",
      },
      {
        title: "ప్రొఫైల్ వెరిఫికేషన్",
        description: "ప్రామాణిక పత్రాల ఆధారంగా ఖాతా మరియు సమాచార ధృవీకరణ.",
      },
      {
        title: "సలహా సేవలు",
        description: "వైవాహిక కౌన్సిలింగ్ మరియు కుటుంబ పరామర్శ సేవలు.",
      },
      {
        title: "కమ్యూనిటీ ఈవెంట్స్",
        description:
          "పరిచయ సమావేశాలు, సాంస్కృతిక కార్యక్రమాలు మరియు నెట్‌వర్కింగ్.",
      },
    ],
    values: [
      {
        title: "సంస్కారాలు & విలువలు",
        description:
          "పరస్పర గౌరవం, నిజాయితీ మరియు కుటుంబ సంప్రదాయాల ప్రాధాన్యం.",
      },
      {
        title: "నమ్మకం & భద్రత",
        description:
          "సభ్యుల వ్యక్తిగత సమాచారం గోప్యంగా మరియు సురక్షితంగా భద్రపరచబడుతుంది.",
      },
      {
        title: "సమాజ ఐక్యత",
        description:
          "విశ్వకర్మ సోదరత్వాన్ని బలపరచటం మరియు అనుకూల జీవిత భాగస్వాములను కనుగొనడంలో కుటుంబాలను మద్దతు.",
      },
      {
        title: "పరిపూర్ణ సమాహితి",
        description:
          "సాంస్కృతిక అనుకూలత మరియు ఆధునిక మ్యాచింగ్ ప్రయోగాల సమన్వయం.",
      },
    ],
    stats: [
      { label: "దైవిక మిలనాలు" },
      { label: "సమాజ సభ్యులు" },
      { label: "గురు కళాకారులు" },
      { label: "విజయ రేటు" },
    ],
    missionDescription:
      "మన కమిటీలో సమాజ నాయకులు, నైపుణ్య కళాకారులు, అనుభవజ్ఞులైన వివాహ సలహాదారులు మరియు సాంకేతిక నిపుణులు కలిసి పనిచేస్తున్నారు — ఆధునిక పరిజ్ఞానంతో మన వారసత్వాన్ని గౌరవించే పవిత్ర వైవాహిక వేదికను సృష్టించడం.",
    missionDescription2:
      "ప్రతి వివాహం ఒక పవిత్ర సమ్మేళనం. సరైన జీవిత భాగస్వామిని కనుగొనడంలో సాంస్కృతిక విలువలు, కుటుంబ పరంపర మరియు వ్యక్తిగత లక్ష్యాలను సమగ్రంగా పరిగణిస్తాం.",
    divineQuote:
      "విశ్వకర్మ దేవుని కళాకారిత్వంలాగే, మేము జతలను జాగ్రత్తగా మరియు జ్ఞానంతో రూపొందిస్తాము.",
    tagline: "దైవిక కళాకారిత్వం శాశ్వత ప్రేమతో కలుస్తుంది",
    // CTA & contact
    ctaTitle: "ఇప్పుడు జాయిన్ అవ్వండి",
    ctaText:
      "మీ ప్రొఫైల్ నమోదు చేసి, విశ్వకర్మ కుటుంబాల్లో సరైన భాగస్వామిని కనుగొనండి.",
    ctaButton: "ఇప్పుడే నమోదు చేయండి",
    contactEmail: "support@vishwakarma.example",
    contactPhone: "+91-XXXXXXXXXX",
    privacyNote:
      "మీ డేటా గోప్యంగా మరియు సురక్షితంగా భద్రపరచబడుతుంది. వ్యక్తిగత సమాచారం మీ నిర్దిష్ట అనుమతివల్ల మాత్రమే భాగస్వామ్యం చేయబడుతుంది.",
    testimonials: [
      {
        name: "రాజు గారు",
        note: "మీ సహాయంతోనే నేను నా జీవన భాగస్వామిని కనుక్కొన్నాను. ఎప్పటికీ కృతజ్ఞతలు!",
      },
    ],
    faq: [
      {
        q: "సభ్యత్వం ఎలా పొందాలి?",
        a: "సైట్‌లో రిజిస్టర్ చేసి, ప్రొఫైల్ పూర్తి చేయండి. వెరిఫికేషన్ తర్వాత యాక్సెస్ ఇస్తాం.",
      },
      {
        q: "డేటా భద్రత ఎలా ఉంటుంది?",
        a: "ఎంక్రిప్షన్ మరియు ప్రైవసీ పాలసీలు పాటిస్తూ మీ సమాచారాన్ని రక్షిస్తాము.",
      },
    ],
  },
  english: {
    communityName: "Vishwakarma Community",
    mainTitle: "Vishwakarma",
    subtitle: "Divine Heritage",
    description:
      "Uniting hearts within the sacred Vishwakarma community — where divine craftsmanship meets eternal love. We honor our celestial lineage by creating lasting marriages that stand the test of time.",
    mantra: "Om Vishwakarmaya Namaha",
    heritageTitle: "Our Divine Heritage",
    missionTitle: "Vishwakarma Community Mission",
    valuesTitle: "Our Core Values",
    statsTitle: "Community Impact",
    services: [
      {
        title: "Personal Matching",
        description:
          "Custom matching considering culture, profession and family preferences.",
      },
      {
        title: "Profile Verification",
        description: "Verified profiles via official documents.",
      },
      {
        title: "Advisory Services",
        description: "Matrimonial counselling and family guidance.",
      },
      {
        title: "Community Events",
        description: "Meetups, introductions and cultural events.",
      },
    ],
    values: [
      {
        title: "Traditions & Values",
        description: "Preserving mutual respect, honesty and family customs.",
      },
      {
        title: "Trust & Security",
        description: "We protect member data with strong privacy controls.",
      },
      {
        title: "Community Unity",
        description:
          "Supporting families to find compatible partners within the community.",
      },
      {
        title: "Perfect Harmony",
        description: "Advanced matching that respects cultural compatibility.",
      },
    ],
    stats: [
      { label: "Blessed Unions" },
      { label: "Community Members" },
      { label: "Master Artisans" },
      { label: "Success Rate" },
    ],
    missionDescription:
      "Our committee includes community leaders, skilled artisans, experienced matrimonial advisors and technical experts — all working to build a sacred matrimonial platform honoring heritage and modern innovation.",
    missionDescription2:
      "We believe every Vishwakarma marriage is a sacred union. Finding the right partner requires cultural sensitivity, respect for artistic traditions, and family heritage.",
    divineQuote:
      "As Lord Vishwakarma crafted the heavens and earth, we create matches with care and wisdom.",
    tagline: "Divine craftsmanship meets eternal love",
    // CTA & contact
    ctaTitle: "Join Now",
    ctaText:
      "Register your profile and find the right partner within the Vishwakarma community.",
    ctaButton: "Register",
    contactEmail: "support@vishwakarma.example",
    contactPhone: "+91-XXXXXXXXXX",
    privacyNote:
      "We keep member data private and secure. Personal information is never shared without consent.",
    testimonials: [
      {
        name: "Raju",
        note: "With their help I found my life partner. Truly grateful!",
      },
    ],
    faq: [
      {
        q: "How to become a member?",
        a: "Register on the site and complete your profile. Access is granted after verification.",
      },
      {
        q: "How is data secured?",
        a: "We use encryption and strict privacy policies to protect member data.",
      },
    ],
  },
};

export default function About() {
  const [language, setLanguage] = useState<"telugu" | "english">("telugu");
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [countUpValues, setCountUpValues] = useState({
    couples: 0,
    members: 0,
    artisans: 0,
    success: 0,
  });

  const headerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const { elementRef: statsRef, isIntersecting: statsInView } =
    useIntersectionObserver({
      threshold: 0.3,
      triggerOnce: true,
    });

  // Get current content based on language
  const currentContent = content[language];

  // Count up animation for stats
  useEffect(() => {
    if (statsInView) {
      const targets = {
        couples: 5000,
        members: 25000,
        artisans: 500,
        success: 96,
      };
      const duration = 2000;
      const startTime = Date.now();

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);

        setCountUpValues({
          couples: Math.floor(targets.couples * easeOutQuart),
          members: Math.floor(targets.members * easeOutQuart),
          artisans: Math.floor(targets.artisans * easeOutQuart),
          success: Math.floor(targets.success * easeOutQuart),
        });

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      animate();
    }
  }, [statsInView]);

  // Enhanced GSAP animations
  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current.children,
        { opacity: 0, y: 50, rotateX: -15 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 1.2,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 80%",
          },
        }
      );
    }
  }, []);

  // Divine Heritage of Vishwakarma Community
  const heritage = [
    {
      icon: Crown,
      title: language === "telugu" ? "దైవిక వంశం" : "Divine Lineage",
      description:
        language === "telugu"
          ? "దైవిక వాస్తుశిల్పి మరియు దైవిక కళాకారుడైన విశ్వకర్మ దేవుని ఆశీర్వాదపు వంశజులు, తరతరాలుగా సృష్టి మరియు ఆవిష్కరణల వారసత్వాన్ని కొనసాగిస్తున్నారు."
          : "Blessed descendants of Lord Vishwakarma, the celestial architect and divine craftsman, carrying forward the legacy of creation and innovation for generations.",
      color: "from-yellow-400 to-orange-500",
      image:
        "https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      icon: Hammer,
      title: language === "telugu" ? "గురు కళాకారులు" : "Master Craftsmen",
      description:
        language === "telugu"
          ? "తరతరాలుగా నైపుణ్య కళాకారులు, ఇంజనీర్లు, కమ్మరులు, వడ్రంగులు, మరియు నిర్మాతలు అసాధారణమైన కళాకారిత్వం మరియు సాంకేతిక నైపుణ్యం ద్వారా నాగరికతను రూపొందించారు."
          : "Generations of skilled artisans, engineers, blacksmiths, carpenters, and builders who have shaped civilization through exceptional craftsmanship and technical expertise.",
      color: "from-blue-500 to-indigo-600",
      image:
        "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      icon: Compass,
      title: language === "telugu" ? "పవిత్ర సంప్రదాయాలు" : "Sacred Traditions",
      description:
        language === "telugu"
          ? "ఆధునికతను స్వీకరిస్తూ ప్రాచీన జ్ఞానాన్ని కాపాడుకోవడం, వైవాహిక బంధాలలో సంప్రదాయం మరియు పురోగతి మధ్య పవిత్ర సమతుల్యతను కాపాడుకోవడం."
          : "Upholding ancient wisdom while embracing modernity, maintaining the sacred balance between tradition and progress in matrimonial bonds.",
      color: "from-emerald-500 to-teal-600",
      // Use the local image placed in public/assets/images (served at /assets/images/...)
      image: "/assets/images/Sacred.png",
    },
    {
      icon: Building,
      title:
        language === "telugu" ? "ఆవిష్కరణ వారసత్వం" : "Innovation Heritage",
      description:
        language === "telugu"
          ? "సృష్టికర్తలు, వాస్తుశిల్పులు మరియు ఆవిష్కర్తల సమాజం, వారు బలమైన పునాదులను నిర్మించడంలో నమ్మకం కలిగి ఉన్నారు - అద్భుతమైన నిర్మాణాలలో మరియు పవిత్ర వివాహాలలో రెండింటిలోనూ."
          : "A community of creators, architects, and innovators who believe in building strong foundations - both in magnificent structures and in sacred marriages.",
      color: "from-rose-500 to-pink-600",
      image:
        "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
  ];

  // Sync language with global setting (localStorage + 'langchange' event)
  useEffect(() => {
    const getInitialLang = () => {
      if (typeof window === 'undefined') return 'telugu';
      const stored = localStorage.getItem('lang');
      return stored === 'english' ? 'english' : 'telugu';
    };

    setLanguage(getInitialLang());

    const onStorage = (e: StorageEvent) => {
      if (e.key === 'lang') {
        setLanguage(e.newValue === 'english' ? 'english' : 'telugu');
      }
    };

    const onLangChange = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail === 'english' || detail === 'telugu') setLanguage(detail);
    };

    window.addEventListener('storage', onStorage);
    window.addEventListener('langchange', onLangChange as EventListener);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('langchange', onLangChange as EventListener);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="about"
      className={cn(
        "min-h-screen relative overflow-hidden transition-colors duration-700 bg-gradient-to-br from-orange-50 via-white to-yellow-50"
      )}
    >
      {/* Enhanced Background Elements */}
      <motion.div
        className="absolute inset-0 opacity-30"
        style={{ y: backgroundY }}
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-orange-400/30 to-red-600/30 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-400/30 to-indigo-600/30 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-gradient-to-br from-yellow-400/20 to-orange-600/20 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2" />
      </motion.div>

      <div className="relative py-10 sm:py-16 md:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Enhanced Header Section */}
          <motion.div
            ref={headerRef}
            className="text-center space-y-6 sm:space-y-8 mb-16 sm:mb-20 lg:mb-24 px-4 sm:px-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <motion.div
              className={cn(
                "inline-flex items-center space-x-2 sm:space-x-3 px-4 sm:px-6 py-2 sm:py-3 backdrop-blur-lg rounded-full border transition-all duration-300 text-xs sm:text-sm bg-white/80 border-orange-200 text-orange-900"
              )}
              whileHover={{ scale: 1.05, y: -2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Crown
                className={cn(
                  "w-4 h-4 sm:w-5 sm:h-5",
                  "text-orange-600"
                )}
              />
              <span className="font-semibold tracking-wide">
                {currentContent.communityName}
              </span>
              <div
                className={cn(
                  "w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full",
                  "bg-orange-600"
                )}
              ></div>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              <motion.h1
                className={cn(
                  "text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif font-bold leading-tight mb-4 px-4 sm:px-0",
                  "text-gray-900"
                )}
                variants={fadeInUp}
              >
                {currentContent.mainTitle}
                <motion.span
                  className="block text-orange-600 mt-1 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {currentContent.subtitle}
                </motion.span>
              </motion.h1>

              <motion.p
                className={cn(
                  "text-lg sm:text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed mt-6 sm:mt-8 mb-6 px-4 sm:px-0",
                  "text-gray-600"
                )}
                variants={fadeInUp}
              >
                {currentContent.description}
              </motion.p>

              <motion.div
                className="flex justify-center items-center space-x-4 sm:space-x-6 mt-6 sm:mt-8 px-4 sm:px-0"
                variants={fadeInUp}
              >
                <motion.div className="text-center">
                  <div
                    className={cn(
                      "text-xs sm:text-sm font-medium mb-2 text-orange-600"
                    )}
                  >
                    {currentContent.mantra}
                  </div>
                  <div className="flex justify-center space-x-1 sm:space-x-2">
                    {[Hammer, Compass, Crown, Wrench].map((Icon, index) => (
                      <motion.div
                        key={index}
                        className={cn(
                          "p-1.5 sm:p-2 rounded-full bg-orange-100"
                        )}
                        animate={{
                          rotate: [0, 360],
                          scale: [1, 1.1, 1],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          delay: index * 0.5,
                        }}
                      >
                        <Icon
                          className={cn(
                            "w-3 h-3 sm:w-4 sm:h-4",
                            "text-orange-600"
                          )}
                        />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Divine Heritage Section */}
          <motion.div
            className="mb-24"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2
              className={cn(
                "text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-center mb-12 sm:mb-16 px-4 sm:px-0",
                "text-gray-900"
              )}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {currentContent.heritageTitle}
            </motion.h2>
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 px-4 sm:px-0"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {heritage.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    className={cn(
                      "group relative rounded-3xl overflow-hidden shadow-xl transition-all duration-500 cursor-pointer bg-white border border-gray-100"
                    )}
                    variants={fadeInUp}
                    whileHover={{
                      y: -15,
                      scale: 1.02,
                      rotateY: 5,
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 10 }}
                  >
                    {/* Background Image */}
                    <div className="relative h-40 sm:h-48 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div
                        className={cn(
                          "absolute inset-0 bg-gradient-to-br opacity-70",
                          item.color
                        )}
                      />
                      <motion.div
                        className="absolute inset-0 flex items-center justify-center"
                        whileHover={{ scale: 1.2, rotate: 360 }}
                        transition={{ duration: 0.8 }}
                      >
                        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                          <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                        </div>
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
                      <h3 className={cn("text-lg sm:text-xl font-bold text-gray-900")}>
                        {item.title}
                      </h3>
                      <p className={cn("text-sm leading-relaxed text-gray-600")}>
                        {item.description}
                      </p>
                      <motion.div
                        className={cn(
                          "h-1 rounded-full bg-gradient-to-r",
                          item.color
                        )}
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Enhanced Mission Section */}
          <motion.div
            className="mb-24"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className={cn(
                "rounded-3xl shadow-2xl overflow-hidden backdrop-blur-lg border transition-all duration-500 bg-white/90 border-white/20"
              )}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <motion.div
                  className="relative h-64 sm:h-80 md:h-auto overflow-hidden order-2 md:order-1"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 via-rose-500/20 to-purple-600/20 backdrop-blur-xl">
                    <div className="absolute inset-0 flex items-center justify-center p-6 sm:p-8 md:p-12">
                      <motion.div
                        className="text-center space-y-4 sm:space-y-6 md:space-y-8"
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                      >
                        <motion.div
                          className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mx-auto bg-gradient-to-br from-amber-500 to-rose-600 rounded-full flex items-center justify-center shadow-2xl"
                          whileHover={{ rotate: 360, scale: 1.1 }}
                          transition={{ duration: 0.8 }}
                        >
                          <Award className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 text-white" />
                        </motion.div>
                        <p
                          className={cn(
                            "text-lg sm:text-xl md:text-2xl font-serif leading-relaxed",
                            "text-gray-800"
                          )}
                        >
                          Excellence in bringing
                          <br />
                          <span className="bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent font-bold">
                            families together
                          </span>
                        </p>
                        <motion.div
                          className="flex justify-center space-x-2"
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          transition={{ delay: 0.5 }}
                        >
                          {[Star, CheckCircle, Heart].map((Icon, index) => (
                            <motion.div
                              key={index}
                              whileHover={{ scale: 1.2, rotate: 15 }}
                              className={cn(
                                "p-2 rounded-full",
                                "bg-amber-100"
                              )}
                            >
                              <Icon
                                className={cn(
                                  "w-4 h-4",
                                  "text-amber-600"
                                )}
                              />
                            </motion.div>
                          ))}
                        </motion.div>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  className="p-6 sm:p-8 md:p-12 space-y-6 sm:space-y-8 order-1 md:order-2"
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  <h2 className={cn("text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-gray-900")}>
                    {currentContent.missionTitle}
                  </h2>
                  <div className="space-y-4 sm:space-y-6">
                    <p className={cn("leading-relaxed text-base sm:text-lg text-gray-600")}>
                      {currentContent.missionDescription}
                    </p>
                    <p className={cn("leading-relaxed text-base sm:text-lg text-gray-600")}>
                      {currentContent.missionDescription2}
                    </p>
                    <div className={cn("p-3 sm:p-4 rounded-lg border-l-4 bg-orange-50 border-orange-500")}>
                      <p
                        className={cn("italic font-medium text-sm sm:text-base text-orange-800")}
                      >
                        "{currentContent.divineQuote}"
                      </p>
                    </div>
                  </div>
                  <motion.div
                    className="pt-6 flex items-center space-x-3"
                    whileHover={{ x: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Hammer className="w-6 h-6 text-orange-600" />
                    <span
                      className={cn("font-semibold text-lg text-gray-800")}
                    >
                      {currentContent.tagline}
                    </span>
                    <ArrowRight className="w-5 h-5 text-orange-600" />
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

          {/* Enhanced Values Section */}
          <motion.div
            className="mb-24"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2
              className={cn(
                "text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-center mb-12 sm:mb-16 px-4 sm:px-0",
                "text-gray-900"
              )}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {currentContent.valuesTitle}
            </motion.h2>
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 px-4 sm:px-0"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {currentContent.values.map((value, index) => {
                const iconMapping = [Heart, Shield, Users, Target];
                const Icon = iconMapping[index];
                return (
                  <motion.div
                    key={index}
                    className={cn(
                      "group rounded-2xl p-8 shadow-lg border transition-all duration-500 cursor-pointer bg-white/90 border-gray-100 hover:bg-white"
                    )}
                    variants={fadeInUp}
                    whileHover={{
                      y: -10,
                      scale: 1.02,
                      boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                    }}
                    onHoverStart={() => setHoveredCard(index)}
                    onHoverEnd={() => setHoveredCard(null)}
                    transition={{ type: "spring", stiffness: 300, damping: 10 }}
                  >
                    <div className="flex items-start space-x-4 sm:space-x-6">
                      <motion.div
                        className="flex-shrink-0"
                        animate={{
                          rotate: hoveredCard === index ? 360 : 0,
                          scale: hoveredCard === index ? 1.1 : 1,
                        }}
                        transition={{ duration: 0.6 }}
                      >
                        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-amber-400 to-rose-600 rounded-xl flex items-center justify-center shadow-lg">
                          <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                        </div>
                      </motion.div>
                      <div className="space-y-3 sm:space-y-4 flex-1">
                        <motion.h3
                          className={cn(
                            "text-lg sm:text-xl md:text-2xl font-bold transition-colors duration-300 text-gray-900 group-hover:text-amber-700"
                          )}
                          animate={{
                            x: hoveredCard === index ? 10 : 0,
                          }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          {value.title}
                        </motion.h3>
                        <motion.p
                          className={cn(
                            "leading-relaxed text-sm sm:text-base md:text-lg text-gray-600"
                          )}
                          animate={{
                            opacity: hoveredCard === index ? 1 : 0.8,
                          }}
                        >
                          {value.description}
                        </motion.p>
                        <motion.div
                          className={cn(
                            "h-1 rounded-full bg-gradient-to-r from-amber-400 to-rose-600"
                          )}
                          initial={{ width: 0 }}
                          animate={{
                            width: hoveredCard === index ? "100%" : "20%",
                          }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Enhanced Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="relative bg-gradient-to-br from-orange-500 via-red-600 to-yellow-600 rounded-3xl p-12 shadow-2xl overflow-hidden"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              {/* Animated background pattern */}
              <div className="absolute inset-0 opacity-20">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-white rounded-full"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      scale: [0, 1, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                    }}
                  />
                ))}
              </div>

              <motion.h2
                className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-center text-white mb-12 sm:mb-16 px-4 sm:px-0"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {currentContent.statsTitle}
              </motion.h2>

              <motion.div
                ref={statsRef as React.RefObject<HTMLDivElement>}
                className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 relative z-10 px-4 sm:px-0"
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
              >
                {[
                  {
                    key: "couples",
                    number: `${countUpValues.couples.toLocaleString()}+`,
                  },
                  {
                    key: "members",
                    number: `${countUpValues.members.toLocaleString()}+`,
                  },
                  { key: "artisans", number: `${countUpValues.artisans}+` },
                  { key: "success", number: `${countUpValues.success}%` },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    className="text-center space-y-2 sm:space-y-4"
                    variants={fadeInUp}
                    whileHover={{ scale: 1.1, y: -10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <motion.div
                      className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white"
                      whileInView={{
                        textShadow: "0 0 20px rgba(255,255,255,0.5)",
                      }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      {stat.number}
                    </motion.div>
                    <motion.div
                      className="text-white/90 text-sm sm:text-base md:text-lg lg:text-xl font-medium px-2"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                    >
                      {currentContent.stats[index].label}
                    </motion.div>
                    <motion.div
                      className="w-8 sm:w-10 md:w-12 h-1 bg-white/60 rounded-full mx-auto"
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      transition={{ duration: 0.6, delay: index * 0.1 + 0.5 }}
                    />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>

          {/* CTA, Contact, Testimonials & FAQ Sections */}
          <motion.div
            className="mt-12 mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div
              className={cn(
                "rounded-3xl p-8 sm:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6",
                "bg-white/90 border border-gray-100"
              )}
            >
              <div className="flex-1">
                <h3
                  className={cn(
                    "text-2xl sm:text-3xl font-serif font-bold",
                    "text-gray-900"
                  )}
                >
                  {currentContent.ctaTitle}
                </h3>
                <p
                  className={cn(
                    "mt-2 text-sm sm:text-base max-w-2xl",
                    "text-gray-600"
                  )}
                >
                  {currentContent.ctaText}
                </p>
              </div>

              <div className="flex items-center space-x-4">
                <a
                  href="/register"
                  className={cn(
                    "inline-flex items-center justify-center px-5 py-3 rounded-full font-semibold shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2",
                    "bg-orange-600 text-white hover:bg-orange-700"
                  )}
                >
                  {currentContent.ctaButton}
                </a>
                <a
                  href={`mailto:${currentContent.contactEmail}`}
                  className={cn(
                    "text-sm underline",
                    "text-orange-700"
                  )}
                >
                  {currentContent.contactEmail}
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            {/* Contact Card */}
            <div
              className={cn(
                "rounded-2xl p-6 shadow-lg",
                "bg-white border border-gray-100"
              )}
            >
              <h4
                className={cn(
                  "text-lg font-semibold mb-2",
                  "text-gray-900"
                )}
              >
                Contact
              </h4>
              <p
                className={cn(
                  "text-sm mb-2",
                  "text-gray-600"
                )}
              >
                {currentContent.contactPhone}
              </p>
              <a
                href={`mailto:${currentContent.contactEmail}`}
                className={cn(
                  "text-sm underline",
                  "text-orange-700"
                )}
              >
                {currentContent.contactEmail}
              </a>
              <p
                className={cn(
                  "mt-3 text-xs",
                  "text-gray-500"
                )}
              >
                {currentContent.privacyNote}
              </p>
            </div>

            {/* Testimonials */}
            <div
              className={cn(
                "rounded-2xl p-6 shadow-lg",
                "bg-white border border-gray-100"
              )}
            >
              <h4
                className={cn(
                  "text-lg font-semibold mb-4",
                  "text-gray-900"
                )}
              >
                Testimonials
              </h4>
              <div className="space-y-4">
                {currentContent.testimonials?.map((t, i) => (
                  <blockquote
                    key={i}
                    className="text-sm"
                    aria-label={`testimonial-${i}`}
                  >
                    <p
                      className={cn(
                        "text-gray-700"
                      )}
                    >
                      &ldquo;{t.note}&rdquo;
                    </p>
                    <footer
                      className={cn(
                        "mt-2 text-xs font-medium",
                        "text-orange-600"
                      )}
                    >
                      — {t.name}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <div
              className={cn(
                "rounded-2xl p-6 shadow-lg",
                "bg-white border border-gray-100"
              )}
            >
              <h4
                className={cn(
                  "text-lg font-semibold mb-4",
                  "text-gray-900"
                )}
              >
                FAQ
              </h4>
              <div className="space-y-3">
                {currentContent.faq?.map((f, idx) => (
                  <details
                    key={idx}
                    className={cn(
                      "group rounded-md p-3",
                      "bg-gray-50"
                    )}
                  >
                    <summary
                      className={cn(
                        "cursor-pointer select-none font-medium",
                        "text-gray-900"
                      )}
                    >
                      {f.q}
                    </summary>
                    <div
                      className={cn(
                        "mt-2 text-sm",
                        "text-gray-600"
                      )}
                    >
                      {f.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
