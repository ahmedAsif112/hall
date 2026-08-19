import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Crown,
  Sparkles,
  UtensilsCrossed,
  ShieldCheck,
  Car,
  Calendar,
  Users,
  ChevronRight,
  Star,
  Play,
  ArrowRight,
  MessageCircle,
  Clock,
  MapPin,
  CheckCircle2,
  HeartHandshake,
  Gem,
  Award,
} from 'lucide-react';
import { LightboxModal } from '../LightboxModal';

export const HomeView: React.FC = () => {
  const {
    settings,
    events,
    decorations,
    menus,
    testimonials,
    setCurrentView,
    setSelectedEventId,
    updatePlanner,
    planner,
  } = useApp();

  const [activeHallId, setActiveHallId] = useState<string>('hall-imperial');
  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    images: string[];
    index: number;
    videoUrl?: string;
    title?: string;
  }>({
    isOpen: false,
    images: [],
    index: 0,
  });

  const featuredEvents = events.filter((e) => e.featured).slice(0, 3);
  const featuredDecorations = decorations.filter((d) => d.featured).slice(0, 3);
  const popularMenus = menus.filter((m) => m.active).slice(0, 3);
  const publishedTestimonials = testimonials.filter((t) => t.published).slice(0, 3);

  const cleanWhatsapp = (settings?.whatsappNumber || '+923001234567').replace(/[^0-9]/g, '');

  const openEvent = (id: string) => {
    setSelectedEventId(id);
    setCurrentView('event-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectDecorAndPlan = (decorId: string) => {
    updatePlanner({ selectedDecorId: decorId });
    setCurrentView('planner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectMenuAndPlan = (menuId: string) => {
    updatePlanner({ selectedMenuId: menuId });
    setCurrentView('planner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#0B1916] text-stone-100 min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-12 pb-20">
        {/* Background Image with Dark Vignette Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=2000&q=85"
            alt="Al-Miraj Grand Banquet Hall"
            className="w-full h-full object-cover object-center scale-105 animate-pulse duration-10000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1916] via-[#0B1916]/80 to-[#07110F]/60" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0,transparent_70%)]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-8">
          {/* Royal Top Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#142924]/90 border border-[#D4AF37]/40 shadow-xl shadow-amber-950/40 backdrop-blur-md">
            <Crown className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-amber-200">
              Premier Luxury Wedding & Banquet Destination
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.15]">
            Where Every Celebration <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-[#F5E6BE] to-[#D4AF37]">
              Becomes a Royal Legacy
            </span>
          </h1>

          {/* Subtitle */}
          <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-stone-300 font-light leading-relaxed">
            Experience timeless elegance in column-free grand ballrooms with 30ft ceilings,
            Austrian crystal chandeliers, master Mughlai catering, and flawless white-glove event hospitality.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => {
                setCurrentView('planner');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E6C665] to-[#B89332] text-[#0B1916] font-bold text-sm tracking-wide shadow-xl shadow-amber-950/50 hover:shadow-amber-500/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#0B1916]" />
              <span>Plan Your Event Online</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                setCurrentView('events');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#142924]/80 hover:bg-[#142924] text-white border border-[#D4AF37]/40 font-semibold text-sm tracking-wide shadow-lg hover:border-[#D4AF37] transition-all flex items-center justify-center gap-2"
            >
              <span>Explore Real Weddings</span>
              <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
            </button>
          </div>

          {/* Key Quick Venue Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-8 border-t border-[#D4AF37]/20 max-w-4xl mx-auto">
            <div className="bg-[#142924]/70 backdrop-blur-sm p-3.5 rounded-xl border border-[#D4AF37]/15">
              <div className="font-serif text-xl sm:text-2xl font-bold text-amber-200">1,500+</div>
              <div className="text-[11px] text-stone-400 uppercase tracking-wider mt-0.5">Guest Capacity</div>
            </div>
            <div className="bg-[#142924]/70 backdrop-blur-sm p-3.5 rounded-xl border border-[#D4AF37]/15">
              <div className="font-serif text-xl sm:text-2xl font-bold text-amber-200">3 Grand</div>
              <div className="text-[11px] text-stone-400 uppercase tracking-wider mt-0.5">Halls & Lawns</div>
            </div>
            <div className="bg-[#142924]/70 backdrop-blur-sm p-3.5 rounded-xl border border-[#D4AF37]/15">
              <div className="font-serif text-xl sm:text-2xl font-bold text-amber-200">5-Star</div>
              <div className="text-[11px] text-stone-400 uppercase tracking-wider mt-0.5">Mughlai Chefs</div>
            </div>
            <div className="bg-[#142924]/70 backdrop-blur-sm p-3.5 rounded-xl border border-[#D4AF37]/15">
              <div className="font-serif text-xl sm:text-2xl font-bold text-amber-200">100%</div>
              <div className="text-[11px] text-stone-400 uppercase tracking-wider mt-0.5">Dual Power Backup</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. GRAND VENUES SHOWCASE SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
            Architectural Opulence
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white">
            Our Prestigious Banquet Halls & Lawns
          </h2>
          <p className="text-sm text-stone-400 max-w-xl mx-auto">
            Choose between majestic indoor column-free banquets or enchanting fairy-lit open air landscaped lawns.
          </p>
        </div>

        {/* Hall Selection Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {settings?.halls?.map((hall) => (
            <button
              key={hall.id}
              onClick={() => setActiveHallId(hall.id)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                activeHallId === hall.id
                  ? 'bg-[#D4AF37] text-stone-950 shadow-lg shadow-amber-500/20'
                  : 'bg-[#142924] text-stone-300 hover:bg-[#1f3d36] border border-[#D4AF37]/20'
              }`}
            >
              <Crown className="w-3.5 h-3.5" />
              <span>{hall.name}</span>
            </button>
          ))}
        </div>

        {/* Active Hall Detailed Showcase Card */}
        {(() => {
          const hall = settings?.halls?.find((h) => h.id === activeHallId) || settings?.halls?.[0];
          if (!hall) return null;
          return (
            <div className="bg-[#142924]/60 border border-[#D4AF37]/30 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-sm grid grid-cols-1 lg:grid-cols-12 gap-0">
              <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-full min-h-[360px] overflow-hidden group">
                <img
                  src={hall.image}
                  alt={hall.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1916] via-transparent to-transparent opacity-80" />
                <div className="absolute top-4 left-4 bg-[#0B1916]/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#D4AF37]/40 text-xs font-semibold text-amber-200">
                  Capacity: {hall.capacity}
                </div>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-2">
                    <Gem className="w-4 h-4" />
                    <span>Signature Venue Space</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-3">
                    {hall.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-300 leading-relaxed mb-6">
                    Meticulously planned for Barat, Walima, and high-profile corporate galas with premium acoustic balance and column-free sightlines.
                  </p>

                  <h4 className="text-xs uppercase tracking-wider text-amber-200/90 font-semibold mb-3">
                    Key Features Included:
                  </h4>
                  <ul className="space-y-2.5">
                    {hall.features?.map((f, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-stone-300">
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-stone-800/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-[11px] text-stone-400 uppercase">Base Venue Rent</div>
                    <div className="text-lg font-bold text-[#F5E6BE]">
                      {settings?.currencySymbol || 'Rs.'} {hall.baseRent.toLocaleString()}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      updatePlanner({ hallId: hall.id });
                      setCurrentView('planner');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B89332] text-[#0B1916] font-bold text-xs shadow-md hover:scale-105 transition"
                  >
                    Select This Hall
                  </button>
                </div>
              </div>
            </div>
          );
        })()}
      </section>

      {/* 3. WHY CHOOSE US (LUXURY PILLARS) */}
      <section className="py-16 bg-[#07110F] border-y border-[#D4AF37]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
              The Gold Standard
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white">
              Why Prestigious Families Trust Al-Miraj
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {settings?.whyChooseUs?.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#142924]/60 border border-[#D4AF37]/20 rounded-2xl p-6 hover:border-[#D4AF37]/50 hover:bg-[#142924] transition duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0B1916] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] mb-4 group-hover:scale-110 group-hover:bg-[#D4AF37] group-hover:text-[#0B1916] transition-all">
                  <Crown className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-base font-bold text-amber-100 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-stone-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED EVENTS SHOWCASE */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
              Recent Royal Celebrations
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white mt-1">
              Featured Weddings & Galas
            </h2>
          </div>

          <button
            onClick={() => {
              setCurrentView('events');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 transition group"
          >
            <span>View All Real Weddings</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredEvents.map((event) => (
            <div
              key={event.id}
              onClick={() => openEvent(event.id)}
              className="bg-[#142924]/50 border border-[#D4AF37]/20 rounded-2xl overflow-hidden hover:border-[#D4AF37]/60 hover:shadow-2xl hover:shadow-amber-950/40 transition duration-300 group cursor-pointer flex flex-col"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={event.coverImage}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-[#0B1916]/85 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-semibold text-[#D4AF37] border border-[#D4AF37]/30">
                  {event.category}
                </div>
                {event.videoUrl && (
                  <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-md p-2 rounded-full text-white">
                    <Play className="w-4 h-4 text-amber-300 fill-amber-300" />
                  </div>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-3 text-[11px] text-stone-400 mb-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#D4AF37]" />
                      {event.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3 text-[#D4AF37]" />
                      {event.guestCount} Guests
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-white group-hover:text-amber-200 transition line-clamp-1">
                    {event.title}
                  </h3>

                  <p className="text-xs text-stone-400 line-clamp-2 mt-2 leading-relaxed">
                    {event.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-800/80 flex items-center justify-between text-xs text-[#D4AF37] font-semibold">
                  <span>Explore Event Album</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. LUXURY STAGE & DECOR PREVIEW */}
      <section className="py-20 bg-[#07110F] border-y border-[#D4AF37]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
                Grand Ambience & Stages
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white mt-1">
                Luxury Wedding Decor Themes
              </h2>
            </div>

            <button
              onClick={() => {
                setCurrentView('decorations');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 transition group"
            >
              <span>Explore All Decor Themes</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredDecorations.map((decor) => (
              <div
                key={decor.id}
                className="bg-[#142924]/60 border border-[#D4AF37]/25 rounded-2xl overflow-hidden hover:border-[#D4AF37]/60 transition duration-300 flex flex-col justify-between"
              >
                <div className="relative h-64 overflow-hidden group">
                  <img
                    src={decor.images[0]}
                    alt={decor.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#0B1916]/85 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-semibold text-[#D4AF37] border border-[#D4AF37]/30">
                    {decor.category}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-[#0B1916]/90 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-bold text-amber-200 border border-[#D4AF37]/40">
                    {settings?.currencySymbol || 'Rs.'} {decor.price.toLocaleString()}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-white mb-2">
                      {decor.name}
                    </h3>
                    <p className="text-xs text-stone-400 line-clamp-2 leading-relaxed mb-4">
                      {decor.description}
                    </p>

                    <div className="space-y-1.5">
                      {decor.features.slice(0, 3).map((f, i) => (
                        <div key={i} className="flex items-center gap-2 text-[11px] text-stone-300">
                          <CheckCircle2 className="w-3 h-3 text-[#D4AF37] shrink-0" />
                          <span className="truncate">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-stone-800 flex items-center justify-between gap-3">
                    <button
                      onClick={() =>
                        setLightboxState({
                          isOpen: true,
                          images: decor.images,
                          index: 0,
                          title: decor.name,
                        })
                      }
                      className="text-xs text-stone-300 hover:text-white underline transition"
                    >
                      View Photos
                    </button>

                    <button
                      onClick={() => selectDecorAndPlan(decor.id)}
                      className="px-4 py-2 rounded-lg bg-[#D4AF37] hover:bg-[#c49f2e] text-stone-950 font-bold text-xs transition shadow-md"
                    >
                      Select Theme
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ROYAL BANQUET MENUS PREVIEW */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
              Master Culinary Craft
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white mt-1">
              Curated Royal Banquet Packages
            </h2>
          </div>

          <button
            onClick={() => {
              setCurrentView('menus');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 transition group"
          >
            <span>View Full Menu & Dish Catalog</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {popularMenus.map((menu) => (
            <div
              key={menu.id}
              className={`bg-[#142924]/60 border rounded-2xl overflow-hidden flex flex-col justify-between transition-all ${
                menu.isPopular
                  ? 'border-[#D4AF37] shadow-xl shadow-amber-950/40 relative'
                  : 'border-[#D4AF37]/25'
              }`}
            >
              {menu.isPopular && (
                <div className="bg-[#D4AF37] text-stone-950 text-[10px] font-bold uppercase tracking-widest py-1 text-center font-serif">
                  Most Popular Wedding Package
                </div>
              )}

              <div className="relative h-48 overflow-hidden">
                <img
                  src={menu.image}
                  alt={menu.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1916] via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 bg-[#0B1916]/90 backdrop-blur-md px-3 py-1 rounded-lg border border-[#D4AF37]/30 text-xs font-bold text-amber-200">
                  {settings?.currencySymbol || 'Rs.'} {menu.pricePerPerson.toLocaleString()} / Person
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-serif text-lg font-bold text-white mb-1">{menu.name}</h3>
                  <p className="text-xs text-amber-200/80 mb-3 italic">{menu.tagline}</p>
                  <p className="text-xs text-stone-400 line-clamp-2 mb-4 leading-relaxed">
                    {menu.description}
                  </p>

                  <div className="space-y-2">
                    <div className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold">
                      Courses Included:
                    </div>
                    {menu.categories.map((c, i) => (
                      <div key={i} className="text-xs text-stone-300 flex items-center justify-between border-b border-stone-800/60 pb-1">
                        <span className="font-medium text-amber-100">{c.name}</span>
                        <span className="text-stone-400 text-[11px]">{c.items.length} Dishes</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-800">
                  <button
                    onClick={() => selectMenuAndPlan(menu.id)}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B89332] text-[#0B1916] font-bold text-xs shadow hover:scale-102 transition"
                  >
                    Select This Menu
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. REAL CLIENT TESTIMONIALS */}
      <section className="py-20 bg-[#07110F] border-y border-[#D4AF37]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
              Words of Gratitude
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white">
              Loved by Brides, Grooms & Families
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {publishedTestimonials.map((item) => (
              <div
                key={item.id}
                className="bg-[#142924]/60 border border-[#D4AF37]/20 rounded-2xl p-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-[#D4AF37]">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#D4AF37]" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-stone-300 italic leading-relaxed">
                    "{item.comment}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-stone-800/80 mt-6">
                  {item.avatarUrl ? (
                    <img
                      src={item.avatarUrl}
                      alt={item.clientName}
                      className="w-10 h-10 rounded-full object-cover border border-[#D4AF37]/40"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center font-bold text-amber-200">
                      {item.clientName.charAt(0)}
                    </div>
                  )}
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-white">{item.clientName}</h4>
                    <p className="text-[11px] text-[#D4AF37]">{item.eventTitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CALL TO ACTION: INTERACTIVE PLANNER & WHATSAPP */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center space-y-8">
        <div className="bg-gradient-to-br from-[#142924] via-[#0B1916] to-[#142924] p-8 sm:p-12 rounded-3xl border border-[#D4AF37]/40 shadow-2xl space-y-6">
          <Crown className="w-12 h-12 text-[#D4AF37] mx-auto animate-bounce duration-1000" />
          
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white">
            Ready to Plan Your Dream Wedding?
          </h2>

          <p className="text-sm sm:text-base text-stone-300 max-w-2xl mx-auto leading-relaxed">
            Use our interactive event builder to select your preferred date, stage decor, banquet menu,
            and calculate your budget estimate — then send everything directly to our banquet directors on WhatsApp.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => {
                setCurrentView('planner');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E6C665] to-[#B89332] text-[#0B1916] font-bold text-sm shadow-xl hover:scale-105 transition flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#0B1916]" />
              <span>Launch Event Planner</span>
            </button>

            <a
              href={`https://wa.me/${cleanWhatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-emerald-700/80 hover:bg-emerald-700 text-white font-bold text-sm shadow-xl hover:scale-105 transition flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Direct WhatsApp Inquiry</span>
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox Viewer */}
      <LightboxModal
        isOpen={lightboxState.isOpen}
        onClose={() => setLightboxState({ ...lightboxState, isOpen: false })}
        images={lightboxState.images}
        initialIndex={lightboxState.index}
        videoUrl={lightboxState.videoUrl}
        title={lightboxState.title}
      />
    </div>
  );
};
