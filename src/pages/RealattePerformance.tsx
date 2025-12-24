import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { ScrollingGallery } from '@/components/ScrollingGallery';
import { RotatedBackgroundGallery } from '@/components/RotatedBackgroundGallery';
import { LeadForm } from '@/components/LeadForm';
import { FooterForm } from '@/components/FooterForm';
import { StickyContactButtons } from '@/components/StickyContactButtons';
import { 
  Target,
  Menu, 
  TrendingUp, 
  Users, 
  Eye, 
  MousePointer, 
  BarChart3,
  ArrowRight,
  ArrowLeft,
  Play,
  CheckCircle,
  Zap,
  Globe,
  Binoculars,
  Moon,
  Sun,
  ChevronLeft,
  ChevronRight,
  X,
  Phone,
  AlertTriangle,
  TrendingUp as TrendingUpIcon,
  Shield,
  Repeat,
  UserX,
  TrendingDown,
  Building,
  Users2,
  Pause
} from 'lucide-react';

// Import images - Change these paths to update gallery photos
import dashboardDemo from '@/assets/dashboard-demo.jpg'; // Change this path to update dashboard image
import landingBg from '@/assets/landing-bg.jpg'; // Change this path to update landing background
import gallery1 from '@/assets/gallery-1.jpeg'; // Change this path to update gallery image 1
import gallery2 from '@/assets/gallery-2.jpeg'; // Change this path to update gallery image 2
import gallery3 from '@/assets/gallery-3.jpeg'; // Change this path to update gallery image 3
import gallery4 from '@/assets/gallery-4.jpeg'; // Change this path to update gallery image 4
import gallery5 from '@/assets/gallery-5.jpeg'; // Change this path to update gallery image 5
import gallery6 from '@/assets/gallery-6.jpeg'; // Change this path to update gallery image 6
import gallery7 from '@/assets/gallery-7.jpeg'; // Change this path to update gallery image 6
import gallery8 from '@/assets/gallery-8.jpeg'; // Change this path to update gallery image 6
import gallery9 from '@/assets/gallery-9.jpeg'; // Change this path to update gallery image 6
import gallery10 from '@/assets/gallery-10.jpeg'; // Change this path to update gallery image 6
import gallery11 from '@/assets/gallery-11.jpeg'; // Change this path to update gallery image 6
import gallery12 from '@/assets/gallery-12.jpeg'; // Change this path to update gallery image 6
import gallery13 from '@/assets/gallery-13.jpeg'; // Change this path to update gallery image 6
import { CaseStudyCarousel } from '@/components/CaseStudyCarousel';
import { relative } from 'path';
import { VideoTestimonials } from '@/components/VideoTestimonials';

const galleryImages = [gallery1, gallery2, gallery3, gallery4, gallery5, gallery6,gallery7,gallery8,gallery9,gallery10,gallery11,gallery12,gallery13 ];

// Landing page background images - Change these paths to update landing page background photos
const landingPageImages = [
  '/lp1.png', // Change this path to update landing page background image 1
  '/lp2.png', // Change this path to update landing page background image 2
  '/lp3.png', // Change this path to update landing page background image 2
  '/lp4.png', // Change this path to update landing page background image 2
  '/lp5.png', // Change this path to update landing page background image 2
  '/lp6.png', // Change this path to update landing page background image 2
  '/lp7.png', // Change this path to update landing page background image 2
];

export default function RealattePerformance() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [zigzagCurrentIndex, setZigzagCurrentIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hideStickyCTA, setHideStickyCTA] = useState(false);
  const [showPopupForm, setShowPopupForm] = useState(false);
  const [hasShownPopup, setHasShownPopup] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      const footer = document.querySelector('#footer');
        if (footer && window.innerWidth < 768) {
          const footerRect = footer.getBoundingClientRect();
          const isFooterVisible = footerRect.top < window.innerHeight + 100;
          setHideStickyCTA(isFooterVisible);
        } else {
          setHideStickyCTA(false);
        }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
    
  }, []);
  
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Show popup form only once on page load - changed to 7 seconds
  useEffect(() => {
    if (!hasShownPopup) {
      const timer = setTimeout(() => {
        setShowPopupForm(true);
        setHasShownPopup(true);
      }, 7000); // Changed from 2000 to 7000 (7 seconds)
      
      return () => clearTimeout(timer);
    }
  }, [hasShownPopup]);

  const zigzagCards = [
    {
      icon: BarChart3,
      title: "Performance Marketing",
      description: "From lead generation to final conversion, we deploy ROI-focused strategies that maximize every rupee spent on digital advertising.",
      color: "text-brand-blue",
      image: gallery1
    },
    {
      icon: Zap,
      title: "Campaign Optimization",
      description: "Real-time campaign adjustments powered by AI and machine learning to ensure peak performance across all platforms.",
      color: "text-brand-green",
      image: gallery2
    },
    {
      icon: Globe,
      title: "Multi-Platform Strategy",
      description: "Comprehensive campaigns across Google, Meta, LinkedIn, YouTube, and programmatic platforms for maximum reach and impact.",
      color: "text-brand-purple",
      image: gallery3
    }
  ];

  const handleZigzagPrev = () => {
    setZigzagCurrentIndex((prev) => (prev === 0 ? zigzagCards.length - 1 : prev - 1));
  };

  const handleZigzagNext = () => {
    setZigzagCurrentIndex((prev) => (prev === zigzagCards.length - 1 ? 0 : prev + 1));
  };

  const navItems = [
    { name: 'Performance', href: '#performance' },
    { name: 'Metrics', href: '#metrics' },
    { name: 'Solutions', href: '#solutions' },
    { name: 'Case Studies', href: '#case-studies' },
  ];

  const scrollToFooterForm = () => {
    const form = document.getElementById('footer-form');
    form?.scrollIntoView({ behavior: 'smooth' });
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="overflow-hidden min-h-screen bg-background text-foreground overflow-x-hidden font-spartan">
      {/* Add Sticky Contact Buttons */}
      <StickyContactButtons />

      {/* Dark Mode Toggle - Desktop */}
      <div className="hidden sm:block fixed left-4 top-80 z-50 bg-background/80 backdrop-blur-lg rounded-full p-0.5 shadow-md border border-border">
        <div
          onClick={() => setIsDarkMode(!isDarkMode)}
          className={`w-8 h-14 flex flex-col items-center justify-between px-0.5 py-1 rounded-full cursor-pointer transition-colors duration-300 ${
            isDarkMode ? 'bg-yellow-400' : 'bg-gray-800'
          }`}
        >
          <div
            className={`w-5 h-5 rounded-full bg-white shadow-sm transform transition-transform duration-300 flex items-center justify-center ${
              isDarkMode ? 'translate-y-6 rotate-180' : 'translate-y-0 rotate-0'
            }`}
          >
            {isDarkMode ? (
              <Moon className="h-3 w-3 text-yellow-600" />
            ) : (
              <Sun className="h-3 w-3 text-orange-500" />
            )}
          </div>
        </div>
      </div>

      <div className="hidden sm:block fixed -right-20 top-80 z-50">
      <Button
          onClick={()=>setShowPopupForm(true)}
          className="bg-red-600 hover:bg-red-700 text-white font-bold py-6 shadow-2xl transition-all duration-300 font-spartan transform -rotate-90 origin-center whitespace-nowrap"
          style={{
            fontSize: '20px',
            borderTopRightRadius: '0px',
            borderBottomRightRadius: '0px',
            minWidth: '180px',
            height: '60px',
            marginRight: '0px'
          }}
        >
          FREE Strategy Call
        </Button>
</div>

{/* Mobile Sticky CTA */}
<div
  id="main-header"
  className={`md:hidden fixed bottom-4 right-4 z-50 transition-all duration-300 ${
    hideStickyCTA ? 'opacity-0 pointer-events-none translate-y-4' : 'opacity-100'
  }`}
>
  <Button
    onClick={()=>setShowPopupForm(true)}
    className="bg-red-600 hover:bg-red-700 text-white rounded-full px-5 py-3 shadow-2xl font-spartan font-bold"
  >
    <Phone className="mr-2 h-4 w-4" />
    FREE Strategy Call
  </Button>
</div>
<button
  onClick={() => setIsDarkMode(!isDarkMode)}
  className="sm:hidden fixed bottom-4 left-4 z-50 p-3 bg-background border border-border shadow-md rounded-full flex items-center justify-center transition-colors duration-200 hover:bg-accent"
>
  {isDarkMode ? (
    <Sun className="w-5 h-5 text-foreground" />
  ) : (
    <Moon className="w-5 h-5 text-foreground" />
  )}
</button>

      {/* Improved Header */}
      <header id="" className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-background/95 dark:bg-background/95 backdrop-blur-xl shadow-lg border-b border-border/20' 
          : 'bg-background/80 dark:bg-background/80 backdrop-blur-md'
      }`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            {/* Logo */}
            <div className="flex items-center">
              <a href="#" className="flex items-center group">
                <img
                  src={isDarkMode ? "/DMM.png" : "/DMMM.png"}
                  alt="Digital Mojo Logo"
                  className={`object-contain group-hover:scale-110 transition-all duration-500 ${
                    scrolled ? (isDarkMode?'h-8 w-auto sm:h-10 sm:w-auto':'h-24 w-auto sm:h-28 sm:w-auto') : (isDarkMode?'h-10 w-auto sm:h-14 sm:w-auto':'h-28 w-auto sm:h-40 sm:w-auto')
                  }`}
                />
              </a>
            </div>

            {/* Desktop Navigation - Improved */}
            <nav className="hidden md:flex items-center justify-center flex-1 ml-12">
              <div className="flex items-center space-x-12">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="relative text-lg font-semibold text-foreground/90 hover:text-foreground transition-colors duration-300 group"
                  >
                    {item.name}
                    <span className="absolute inset-x-0 -bottom-2 h-0.5 bg-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                  </a>
                ))}
              </div>
            </nav>

            {/* CTA Button - Desktop */}
            <div className="hidden md:flex items-center">
              <Button 
                onClick={()=>setShowPopupForm(true)}
                className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Get Free Strategy Call
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-3">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-md hover:bg-muted/50 transition-colors duration-200"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5 text-foreground" />
                ) : (
                  <Menu className="h-5 w-5 text-foreground" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-border/20 bg-background/95 backdrop-blur-xl">
              <nav className="py-4 space-y-2">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="block px-4 py-3 text-base font-medium text-foreground/80 hover:text-foreground hover:bg-muted/50 rounded-md transition-all duration-200"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                ))}
                <div className="px-4 py-2">
                  <Button 
                    onClick={()=>setShowPopupForm(true)}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3"
                  >
                    Get Free Strategy Call
                  </Button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Enhanced Hero Section */}
      <section className="pt-24 sm:pt-32 pb-8 sm:pb-12 px-4 sm:px-6 relative overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-red-50/20 dark:to-red-950/20"></div>
        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="space-y-6 lg:space-y-8 text-center lg:text-left">
              <div className="space-y-4 lg:space-y-6">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight text-foreground">
                  <span className="block mb-2">Best Real Estate</span>
                  <span className="block mb-2"><span className={`${isDarkMode ? 'text-yellow-500' : 'text-red-600'}`}>Digital Marketing Agency</span> in India to </span>
                  <span className="block mb-4">
                  Sell Your Units <span className="bg-gradient-to-r from-red-600 to-red-700 text-white px-3 py-1 rounded-4xl inline-block transform -rotate-2 shadow-xl text-[28px] sm:text-[44px] md:text-[54px] lg:text-[64px]">47% Faster</span>
                  </span>
                </h1>
                <br />
                <p className="text-sm sm:text-xl md:text-2xl lg:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
                  <span className={`${isDarkMode ? 'text-yellow-500' : 'text-white'}`}>Accelerate Your Residential Project Sales by 47%* with our NOW Framework: Powered by AI, Machine Learning, and Big Data to Drive Qualified Leads, Site Visits, and sales.</span>
                </p>
              </div>
              
              <div className="flex justify-center lg:justify-start px-4 sm:px-0">
                <Button
                  size="lg"
                  onClick={() => setShowPopupForm(true)}
                  className="w-full sm:w-auto max-w-sm
                             text-base sm:text-lg 
                             px-6 sm:px-8 
                             py-4 sm:py-5 
                             bg-gradient-to-r from-red-600 to-red-700 
                             hover:from-red-700 hover:to-red-800 
                             font-bold 
                             transform hover:scale-105 
                             shadow-xl 
                             transition-all duration-300 
                             animate-bounce"
                >
                  <Target className="mr-2 h-5 w-5" />
                  <span className="text-center leading-tight">Boost Your Sales by 47%</span>
                </Button>
              </div>

              {/* Enhanced Stats Preview - Mobile optimized single row */}
              <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 sm:pt-8 max-w-2xl mx-auto lg:mx-0">
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-foreground mb-1 sm:mb-2">
                    <span className=""><AnimatedCounter end={117} duration={2000} />+</span>
                    {/* <span className="hidden sm:block"><AnimatedCounter end={117} duration={2000} />+</span> */}
                  </div>
                  <div className="text-xs sm:text-sm md:text-base text-muted-foreground font-semibold">Clients Scaled</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-foreground mb-1 sm:mb-2">
                    <span className=""><AnimatedCounter end={3.7} decimals={1} duration={2200} />M+</span>
                    {/* <span className="hidden sm:block"><AnimatedCounter end={3.7} decimals={1} duration={2200} />M+</span> */}
                  </div>
                  <div className="text-xs sm:text-sm md:text-base text-muted-foreground font-semibold">Leads Generated</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-foreground mb-1 sm:mb-2">
                    <span className=""><AnimatedCounter end={23.8} decimals={1} duration={2400} />K+</span>
                    {/* <span className="hidden sm:block"><AnimatedCounter end={23.8} decimals={1} duration={2400} />K+</span> */}
                  </div>
                  <div className="text-xs sm:text-sm md:text-base text-muted-foreground font-semibold">Units Sold</div>
                </div>
              </div>
            </div>

            {/* Right Side - Banner Image */}
            <div className="text-center lg:text-right relative">
      <video
        ref={videoRef}
        src="/GL 2 Reel.mp4"
        poster="/uwu2.jpeg" 
        loop
        
        playsInline
        className={`mx-auto lg:ml-auto rounded-3xl transition-all duration-500
          ${isDarkMode ? 'shadow-2xl transform hover:scale-105' : 'hover:scale-105'}
          w-[280px] sm:w-[360px] md:w-[560px] max-h-[720px]`}
      />

      <button
        onClick={togglePlay}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black/60 text-white p-2 rounded-full backdrop-blur-md transition-all"
      >
        {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
      </button>
    </div>

          </div>
        </div>
      </section>

      {/* Data Table Section - White Background */}
      
      <section id="performance" className="scroll-mt-32 py-6 sm:py-12 px-4 sm:px-6 relative bg-white dark:bg-gray-900">
        <div 
          className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-orange/10"
          style={{
            transform: `translateY(${scrollY * 0.3}px)`,
          }}
        ></div>
        <div className="container mx-auto relative z-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-6 sm:mb-8 animate-slide-up text-gray-900 dark:text-gray-100 slide-in-left">
            Delivering ROI that'll give your competitors chills.
          </h2>
          
          <div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-xl shadow-2xl p-3 sm:p-4 max-w-full mx-auto animate-slide-up slide-in-up" style={{animationDelay: '0.3s'}}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm sm:text-base md:text-lg min-w-[600px]">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-3 font-bold">Platform</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-3 font-bold">Clicks</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-3 font-bold">Impressions</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-3 font-bold">CTR</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-3 font-bold">Conversions</th>
                    <th className="text-left py-2 sm:py-3 px-2 sm:px-3 font-bold">Spend (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100 dark:border-gray-700">
                    <td className="py-2 sm:py-3 px-2 sm:px-3 font-semibold">Google Ads</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={156789543} /></td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={12456789123} /></td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={1.26} decimals={2} suffix="%" /></td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={3245678} decimals={2} /></td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={2876543210} prefix="₹" /></td>
                  </tr>
                  <tr className="border-b border-gray-100 dark:border-gray-700">
                    <td className="py-2 sm:py-3 px-2 sm:px-3 font-semibold">Meta Platforms</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={98765432} /></td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={8765432198} /></td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={1.13} decimals={2} suffix="%" /></td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={2134567} decimals={2} /></td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={1987654321} prefix="₹" /></td>
                  </tr>
                  <tr className="border-b border-gray-100 dark:border-gray-700">
                    <td className="py-2 sm:py-3 px-2 sm:px-3 font-semibold">LinkedIn</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={45678901} /></td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={3456789012} /></td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={1.32} decimals={2} suffix="%" /></td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={987654} decimals={2} /></td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={876543210} prefix="₹" /></td>
                  </tr>
                  <tr className="border-b border-gray-100 dark:border-gray-700">
                    <td className="py-2 sm:py-3 px-2 sm:px-3 font-semibold">YouTube</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={123456789} /></td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={9876543210} /></td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={1.25} decimals={2} suffix="%" /></td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={1567890} decimals={2} /></td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={1234567890} prefix="₹" /></td>
                  </tr>
                  <tr className="border-b border-gray-100 dark:border-gray-700">
                    <td className="py-2 sm:py-3 px-2 sm:px-3 font-semibold">Programmatic</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={67890123} /></td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={5432109876} /></td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={1.25} decimals={2} suffix="%" /></td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={876543} decimals={2} /></td>
                    <td className="py-2 sm:py-3 px-2 sm:px-3"><AnimatedCounter end={654321098} prefix="₹" /></td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-gray-900 dark:bg-gray-700 text-white rounded-lg">
              <div className="text-center">
                <div className="text-sm sm:text-base uppercase tracking-wider text-gray-400 mb-1">Total Investment</div>
                <div className="text-xl sm:text-2xl md:text-3xl font-bold">
                  <AnimatedCounter end={7620764963} prefix="₹" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="clients" className="py-12 sm:py-16 px-4 sm:px-6 bg-white dark:bg-gray-900">
        <div className="container mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-bold font-spartan text-gray-900 dark:text-white">
              Partnered with <span className="text-blue-600 dark:text-blue-400">Brands</span> that demand <span className="text-blue-600 dark:text-blue-400">Results</span>
            </h2>
          </div>

          {/* Desktop Grid Layout */}
          <div className="hidden md:grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 place-items-center">
            {Array.from({ length: 32 }, (_, i) => (
              <div
                key={i}
                className="group p-4 bg-gray-50 dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 h-20 w-28 flex items-center justify-center filter grayscale hover:grayscale-0 animate-fade-in"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <img
                  src={`/client-logo/logo-${i + 1}.png`}
                  alt={`Client Logo ${i + 1}`}
                  className={`object-contain ${
                    i === 0 || i === 3 ? 'h-16' : 'h-12'
                  } w-auto transition-all duration-300`}
                />
              </div>
            ))}
          </div>

          {/* Mobile Infinite Scroll */}
          <div className="md:hidden overflow-hidden whitespace-nowrap px-2 py-4 relative">
            <div className="inline-flex space-x-4 animate-scroll-slow">
              {/* Create 3 sets for truly infinite scroll */}
              {[...Array(3)].flatMap((_, setIndex) => (
                Array.from({ length: 32 }, (_, i) => (
                  <div
                    key={`set-${setIndex}-logo-${i}`}
                    className="inline-block p-3 bg-gray-50 dark:bg-gray-800 rounded-lg shadow-md h-16 w-20 flex-shrink-0 flex items-center justify-center"
                  >
                    <img
                      src={`/client-logo/logo-${i + 1}.png`}
                      alt={`Client Logo ${i + 1}`}
                      className="h-8 w-auto object-contain"
                    />
                  </div>
                ))
              ))}
            </div>
          </div>
        </div>
      </section>

      
      {/* Metrics + Live Dashboard Section - Updated Pain Points section */}
      {/* Metrics + Live Dashboard Section - Background: Yellow */}
      <section id="metrics" className="scroll-mt-32 py-12 sm:py-16 px-4 sm:px-6 relative bg-gradient-to-br from-yellow-400 to-yellow-500 dark:from-yellow-600/30 dark:to-yellow-700/30">
        <div 
          className="absolute inset-0 bg-gradient-to-r from-brand-purple/10 to-brand-blue/10"
          style={{
            transform: `translateY(${scrollY * 0.2}px)`,
          }}
        ></div>
        
        <div className="container mx-auto relative z-0">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 animate-slide-up text-gray-900 dark:text-gray-100 slide-in-right">
              Digital Mojo by the <span className="text-blue-700 dark:text-blue-400">Metrics</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-800 dark:text-gray-200 max-w-3xl mx-auto animate-slide-up slide-in-up font-medium" style={{animationDelay: '0.2s'}}>
            At Digital Mojo, we don't do "general marketing." We do Real Estate Growth Engineering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
            <Card className="text-center p-4 sm:p-6 card-hover animate-slide-up slide-in-left bg-white dark:bg-gray-800">
              <CardContent className="pt-3 sm:pt-4">
                <MousePointer className="mx-auto mb-3 sm:mb-4 h-10 w-10 sm:h-12 w-12 text-brand-blue animate-float" />
                <div className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3 text-gray-900 dark:text-gray-100">
                  <AnimatedCounter end={415363674} duration={3000} />
                </div>
                <div className="text-base sm:text-lg text-gray-700 dark:text-gray-300 font-medium">Total Clicks</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-4 sm:p-6 card-hover animate-slide-up slide-in-up bg-white dark:bg-gray-800" style={{animationDelay: '0.2s'}}>
              <CardContent className="pt-3 sm:pt-4">
                <Eye className="mx-auto mb-3 sm:mb-4 h-10 w-10 sm:h-12 w-12 text-brand-green animate-float" style={{animationDelay: '1s'}} />
                <div className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3 text-gray-900 dark:text-gray-100">
                  <AnimatedCounter end={39589557928} duration={3500} />
                </div>
                <div className="text-base sm:text-lg text-gray-700 dark:text-gray-300 font-medium">Total Impressions</div>
              </CardContent>
            </Card>
            
            <Card className="text-center p-4 sm:p-6 card-hover animate-slide-up slide-in-right bg-white dark:bg-gray-800" style={{animationDelay: '0.4s'}}>
              <CardContent className="pt-3 sm:pt-4">
                <TrendingUp className="mx-auto mb-3 sm:mb-4 h-10 w-10 sm:h-12 w-12 text-brand-orange animate-float" style={{animationDelay: '2s'}} />
                <div className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3 text-gray-900 dark:text-gray-100">
                  <AnimatedCounter end={8630060.39} decimals={2} duration={4000} />
                </div>
                <div className="text-base sm:text-lg text-gray-700 dark:text-gray-300 font-medium">Total Conversions</div>
              </CardContent>
            </Card>
          </div>
          

          {/* Live Performance Dashboard Section */}
          <div className=" grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center max-w-6xl mx-auto -z-10">
            <div className="space-y-6 sm:space-y-8 animate-slide-up slide-in-left">
              <div className="text-center lg:text-left mb-8">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                  Your <span className="text-red-600">Pain Points</span>,
                </h2>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                  Our <span className="text-green-600">Growth Plan</span>.
                </h3>
              </div>
              
              {/* Desktop Layout */}
              <div className="hidden md:block space-y-8">
                <div className="flex items-start space-x-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-red-500 hover:border-red-600 transform hover:-translate-y-1">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center shadow-lg">
                    <UserX className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Random Inquiries, Low Conversions?</h4>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      We run targeted campaigns that bring serious buyers, not time-wasters.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-orange-500 hover:border-orange-600 transform hover:-translate-y-1">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg">
                    <Users2 className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Relying on Just Channel Partners?</h4>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      Build your own independent digital funnel. Own your leads. Control your brand.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-blue-500 hover:border-blue-600 transform hover:-translate-y-1">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                    <Shield className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Low Trust in Your Brand?</h4>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      We craft a brand presence that sells trust before you sell flats.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-purple-500 hover:border-purple-600 transform hover:-translate-y-1">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                    <TrendingDown className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Leads Drop After Launch Phase?</h4>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      Our always-on model keeps your bookings strong, not seasonal.
                    </p>
                  </div>
                </div>
              </div>

              {/* Mobile Layout - Completely redesigned professional cards */}
              <div className="md:hidden space-y-4">
                <div className="bg-gradient-to-r from-red-50 to-red-100 dark:from-red-900/30 dark:to-red-800/30 rounded-2xl p-5 border border-red-200 dark:border-red-800 shadow-lg">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <UserX className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Random Inquiries, Low Conversions?</h4>
                      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                        We run targeted campaigns that bring serious buyers, not time-wasters.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-800/30 rounded-2xl p-5 border border-orange-200 dark:border-orange-800 shadow-lg">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Users2 className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Relying on Just Channel Partners?</h4>
                      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                        Build your own independent digital funnel. Own your leads. Control your brand.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 rounded-2xl p-5 border border-blue-200 dark:border-blue-800 shadow-lg">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Shield className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Low Trust in Your Brand?</h4>
                      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                        We craft a brand presence that sells trust before you sell flats.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30 rounded-2xl p-5 border border-purple-200 dark:border-purple-800 shadow-lg">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <TrendingDown className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Leads Drop After Launch Phase?</h4>
                      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                        Our always-on model keeps your bookings strong, not seasonal.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-center mt-8 px-4">
                <Button  
                  size="lg" 
                  onClick={() => setShowPopupForm(true)}
                  className="w-full max-w-sm sm:max-w-md sm:w-auto
                             bg-red-600 hover:bg-red-700 
                             text-white font-bold 
                             text-base sm:text-lg 
                             px-6 sm:px-8 py-4 sm:py-5 
                             rounded-xl 
                             transition-all duration-300 transform 
                             hover:scale-105 
                             shadow-xl 
                             animate-bounce"
                >
                  <Target className="mr-2 h-5 w-5" />
                  <span className="text-center">Boost Your Real Estate Sales by 47%</span>
                </Button>
              </div>
            </div>
            
            <div className="relative mb-12 sm:mb-8">
              <div className="relative rounded-xl overflow-hidden shadow-lg max-w-6xl mx-auto">
                <video
                  src="/vid.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full max-h-[600px] object-contain rounded-xl"
                ></video>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real Estate Creatives Gallery - Updated to show 2 images adjacent */}
      <section  className="py-6 sm:py-12 px-4 sm:px-6 relative bg-white dark:bg-gray-900">
        
        <div className="container mx-auto relative z-30">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-gray-100 slide-in-up">
            A Full-Funnel Growth System. Not Just Ads.
            </h2>
            <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto slide-in-up font-medium" style={{animationDelay: '0.2s'}}>
            From Hyderabad to Mumbai to Tier-2 towns, we specialize in putting builders and their projects on the map – digitally, emotionally, and commercially.
            </p>
          </div>

          <div className="z-9999 slide-in-up" style={{animationDelay: '0.4s',position: 'relative',zIndex:9999}}>
            <ScrollingGallery images={galleryImages} />
          </div>
        </div>
      </section>

      {/* Always On, Always Transparent with Video - Yellow Background */}
      <section className="py-12 px-4 sm:px-6 bg-[#f0bc00] dark:bg-[#f0bc00]/20 relative overflow-hidden">
  

  <div className="container mx-auto relative z-0">
    <div className="text-center max-w-3xl mx-auto mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white slide-in-left">
        Numbers That Builders Respect.
      </h2>
    </div>

    <div className=" grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
      {/* LEFT COLUMN */}
      <div className="space-y-6">
        <div className="flex items-start space-x-3 slide-in-left">
          <span className="text-green-600 text-2xl">✅</span>
          <p className="text-gray-800 dark:text-gray-100 text-lg font-medium">
            <strong>3x Growth in Bookings in 6 Months</strong><br />
            Hyderabad Builder (3 Projects)
          </p>
        </div>
        <div className="flex items-start space-x-3 slide-in-left" style={{ animationDelay: '0.1s' }}>
          <span className="text-green-600 text-2xl">✅</span>
          <p className="text-gray-800 dark:text-gray-100 text-lg font-medium">
            <strong>₹1.2 CR in Direct Sales from ₹9L Ad Spend</strong><br />
            Pune-based Developer
          </p>
        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div className=" space-y-6">
        <div className="flex items-start space-x-3 slide-in-right">
          <span className="text-green-600 text-2xl">✅</span>
          <p className="text-gray-800 dark:text-gray-100 text-lg font-medium">
            <strong>2,000+ Inquiries Generated in 60 Days</strong><br />
            Bangalore Premium Villa Project
          </p>
        </div>
        <div className="flex items-start space-x-3 slide-in-right" style={{ animationDelay: '0.1s' }}>
          <span className="text-green-600 text-2xl">✅</span>
          <p className="text-gray-800 dark:text-gray-100 text-lg font-medium">
            <strong>₹800/sqft Increase in Brand Value</strong><br />
            Mid-size Developer in Vizag
          </p>
        </div>
      </div>
    </div>

    <p className="mt-12 text-center text-xl text-gray-900 dark:text-white font-semibold slide-in-up" style={{ animationDelay: '0.2s' }}>
      Let's make your numbers the next headline.
    </p>
  </div>
</section>

      {/* Performance Solutions We Offer - White Background */}
      <section id="solutions" className="scroll-mt-32 py-6 sm:py-12 px-4 sm:px-6 relative bg-white dark:bg-gray-900">
        <div 
          className="absolute inset-0 bg-gradient-to-b from-brand-orange/10 to-brand-yellow/10"
          style={{
            transform: `translateY(${scrollY * 0.1}px)`,
          }}
        ></div>
        <div className="container mx-auto relative z-0">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-gray-100 slide-in-up">
              Performance Solutions <br/><span className="text-[#06aed7]">We Offer</span>
            </h2>
          </div>

          {/* Desktop View - Zig-zag with large images and AI banners */}
          <div className="hidden md:block space-y-16 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="relative w-full md:w-1/2">
                <img
                  src={gallery1}
                  alt="Performance Marketing"
                  className="w-full h-64 rounded-xl shadow-2xl object-cover"
                />
                
              </div>
              <div className="w-full md:w-1/2 space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <BarChart3 className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Performance Marketing</h3>
                </div>
                <p className="text-gray-700 dark:text-gray-300 text-lg font-medium leading-relaxed">
                  From lead generation to final conversion, we deploy ROI-focused strategies 
                  that maximize every rupee spent on digital advertising.
                </p>
                <Button onClick={()=>setShowPopupForm(true)} variant="outline" className="group-hover:bg-brand-blue group-hover:text-white transition-all text-lg font-semibold px-6 py-3 animate-bounce">
                  Learn More <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>

            <div className="flex flex-col md:flex-row-reverse items-center gap-12">
              <div className="relative w-full md:w-1/2">
                <img
                  src={gallery2}
                  alt="Campaign Optimization"
                  className="w-full h-64 rounded-xl shadow-2xl object-cover"
                />
                
              </div>
              <div className="w-full md:w-1/2 space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center">
                    <Zap className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Campaign Optimization</h3>
                </div>
                <p className="text-gray-700 dark:text-gray-300 text-lg font-medium leading-relaxed">
                  Real-time campaign adjustments powered by AI and machine learning 
                  to ensure peak performance across all platforms.
                </p>
                <Button onClick={()=>setShowPopupForm(true)} variant="outline" className="group-hover:bg-brand-green group-hover:text-white transition-all text-lg font-semibold px-6 py-3 animate-bounce">
                  Learn More <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="relative w-full md:w-1/2">
                <img
                  src={gallery3}
                  alt="Multi-Platform Strategy"
                  className="w-full h-64 rounded-xl shadow-2xl object-cover"
                />
                
              </div>
              <div className="w-full md:w-1/2 space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                    <Globe className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Multi-Platform Strategy</h3>
                </div>
                <p className="text-gray-700 dark:text-gray-300 text-lg font-medium leading-relaxed">
                  Comprehensive campaigns across Google, Meta, LinkedIn, YouTube, 
                  and programmatic platforms for maximum reach and impact.
                </p>
                <Button onClick={()=>setShowPopupForm(true)} variant="outline" className="group-hover:bg-brand-purple group-hover:text-white transition-all text-lg font-semibold px-6 py-3 animate-bounce">
                  Learn More <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Mobile View - Carousel with large images and AI banners */}
          <div className="md:hidden relative">
  <div className="overflow-hidden">
    <div
      className="flex transition-transform duration-300 ease-in-out"
      style={{
        transform: `translateX(-${zigzagCurrentIndex * 100}%)`,
      }}
    >
      {zigzagCards.map((card, index) => {
        const Icon = card.icon;

        return (
          <div key={index} className="w-full flex-shrink-0 px-2">
            <Card className="p-4 text-center shadow-xl bg-white dark:bg-gray-800">
              <CardContent className="space-y-4">
                <div className="relative">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-56 object-cover rounded-xl shadow-lg mb-4"
                  />
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      card.color === "text-brand-blue"
                        ? "bg-blue-500"
                        : card.color === "text-brand-green"
                        ? "bg-green-500"
                        : "bg-purple-500"
                    }`}
                  >
                    <Icon className="h-4 w-4 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                    {card.title}
                  </h3>
                </div>
                <p className="text-gray-700 dark:text-gray-300 text-base leading-relaxed">
                  {card.description}
                </p>
                <Button
                  onClick={() => setShowPopupForm(true)}
                  variant="outline"
                  className="w-full text-base py-3 font-semibold animate-bounce"
                >
                  Learn More <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </CardContent>
            </Card>
          </div>
        );
      })}
    </div>
  </div>
            {/* Navigation Arrows */}
            <Button
              variant="outline"
              size="icon"
              className="absolute -left-10 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 touch-manipulation"
              onClick={handleZigzagPrev}
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="absolute -right-10 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 touch-manipulation"
              onClick={handleZigzagNext}
            >
              <ChevronRight className="h-6 w-6" />
            </Button>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-4 space-x-2">
              {zigzagCards.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === zigzagCurrentIndex ? 'bg-primary' : 'bg-gray-300'
                  }`}
                  onClick={() => setZigzagCurrentIndex(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Landing Page Showcase - Yellow Background */}
      <section className="py-8 sm:py-12 px-4 sm:px-6 relative overflow-hidden min-h-[40vh] sm:min-h-[60vh] flex items-center justify-center bg-white/80 dark:bg-[#f0bc00]/20">
        {/* Rotated Background Gallery */}
        <RotatedBackgroundGallery images={landingPageImages} />
        
        <div className="relative z-10 container mx-auto text-center ">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-gray-100 slide-in-up">
            Landing Pages That <span className="text-[#06aed7]">Converts</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-800 dark:text-gray-200 mb-6 max-w-3xl mx-auto slide-in-up font-medium" style={{animationDelay: '0.2s'}}>
            Maximize every visitor's potential with high-impact designs that turn clicks into customers. 
            Our landing pages are engineered for conversion optimization.
          </p>
          
          <Button  
            size="lg" 
            onClick={()=>setShowPopupForm(true)}
            className="text-base sm:text-lg px-6 py-3 animate-bounce button-hover-red bg-red-500 hover:bg-red-600 slide-in-up font-semibold text-white" 
            style={{animationDelay: '0.4s'}}
          >
            <Binoculars className="mr-2 h-5 w-5" />
            Turn Clicks Into Customers
          </Button>
        </div>
      </section>

      <VideoTestimonials />

      {/* Case Studies Carousel - White Background */}
      <section id="case-studies" className="scroll-mt-32 py-4 sm:py-8 px-3 sm:px-4 relative bg-white dark:bg-gray-900">
        <div 
          className="absolute inset-0 bg-gradient-to-r from-brand-purple/10 to-brand-green/10"
          style={{
            transform: `translateY(${scrollY * 0.1}px)`,
          }}
        ></div>
        <div className="container mx-auto relative z-0">
          <div className="text-center mb-4 sm:mb-6">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 text-gray-900 dark:text-gray-100 slide-in-up">
              High-Performance Marketing Success Stories
            </h2>
            <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto slide-in-up font-medium" style={{animationDelay: '0.2s'}}>
              Explore how our data-driven campaigns have delivered exceptional results 
              for leading real estate developers across India.
            </p>
          </div>

          <CaseStudyCarousel />
        </div>
      </section>
      
      {/* Footer - New Layout: Left (Tagline + CTA) | Right (Embedded Form) */}
      <div id="footer" className="bg-grey-400 dark:bg-black text-accent-black dark:text-white py-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-8 items-center max-w-2xl mx-auto">
            {/* Top - Tagline and CTA */}
            <div className="text-center">
              <h3 className="text-3xl md:text-4xl font-bold mb-6 font-spartan">
                Sell your Real Estate{" "}
                <span className="italic text-[47px] md:text-[60px] text-red-500">
                  47%
                </span>{" "}
                faster
              </h3>

              <Button
                onClick={()=>setShowPopupForm(true)}
                className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 shadow-lg font-spartan animate-bounce"
              >
                <Phone className="mr-2 h-5 w-5" />
                FREE Strategy Call
              </Button>
            </div>

            {/* Bottom - Form */}
            <div id="footer-form" className="w-full">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
                <h3 className="text-2xl font-bold text-center text-gray-900 dark:text-gray-100 mb-6">
                  Get Your Free Strategy Call
                </h3>
                <FooterForm />
              </div>
            </div>
          </div>

          {/* Footer Links & Credits */}
          <div className="mt-12 border-t border-gray-300 dark:border-gray-700 pt-6 text-sm flex flex-col sm:flex-row justify-between items-center px-2 sm:px-6 gap-2 sm:gap-4">

            {/* Left: Credit */}
            <p className="text-gray-600 dark:text-gray-400 font-spartan text-center sm:text-left">
              © 2025, Made with <span className="text-red-500">♥</span> by <span className="font-semibold text-black dark:text-yellow-400">Digital Mojo</span>
            </p>

            {/* Right: Links */}
            <div className="flex gap-4 justify-center flex-wrap text-sm font-spartan">
              <a
                href="https://digitalmojo.in/privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline text-black dark:text-yellow-300"
              >
                Privacy Policy
              </a>
              <span className="text-gray-400">|</span>
              <a
                href="https://digitalmojo.in/certifications/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline text-black dark:text-yellow-300"
              >
                ISO 9001:2015 Certified
              </a>
            </div>

          </div>
        </div>
      </div>
      
      <LeadForm 
        isOpen={showPopupForm} 
        onClose={() => setShowPopupForm(false)} 
      />
    </div>
  );
}
