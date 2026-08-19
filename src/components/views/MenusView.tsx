import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  UtensilsCrossed,
  CheckCircle2,
  Sparkles,
  Flame,
  Check,
  ChefHat,
  Coffee,
  Heart,
  Plus,
} from 'lucide-react';

export const MenusView: React.FC = () => {
  const { menus, settings, updatePlanner, planner, setCurrentView, notifySuccess } = useApp();
  const [selectedMenuId, setSelectedMenuId] = useState<string>(menus[0]?.id || 'menu-imperial-royal');

  const currentMenu = menus.find((m) => m.id === selectedMenuId) || menus[0];

  const handleSelectPackage = (menuId: string, name: string) => {
    updatePlanner({ selectedMenuId: menuId });
    setCurrentView('planner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    notifySuccess(`Banquet menu "${name}" selected for your event!`);
  };

  const getDietaryBadge = (diet?: string) => {
    switch (diet) {
      case 'Mughlai Specialty':
        return (
          <span className="bg-amber-900/40 text-amber-300 border border-amber-500/40 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#D4AF37]" />
            Specialty
          </span>
        );
      case 'Non-Veg':
        return (
          <span className="bg-red-950/60 text-red-300 border border-red-500/40 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
            <Flame className="w-3 h-3 text-red-400" />
            Non-Veg
          </span>
        );
      case 'Veg':
        return (
          <span className="bg-emerald-950/60 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold px-2 py-0.5 rounded-full">
            Vegetarian
          </span>
        );
      case 'Sweet':
        return (
          <span className="bg-pink-950/60 text-pink-300 border border-pink-500/40 text-[10px] font-bold px-2 py-0.5 rounded-full">
            Dessert
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-[#0B1916] text-stone-100 min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="text-center space-y-3 mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#142924] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-wider text-amber-200">
          <ChefHat className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Royal Mughlai Banquet Catalog</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white">
          Royal Catering & Banquet Menus
        </h1>
        <p className="text-sm text-stone-400 max-w-2xl mx-auto">
          Crafted by our celebrated executive chefs using pure Desi Ghee, mountain-grazed mutton,
          aged basmati, and royal confectionery traditions.
        </p>
      </div>

      {/* Package Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        {menus.map((menu) => {
          const isActive = menu.id === selectedMenuId;
          const isChosenInPlanner = planner.selectedMenuId === menu.id;

          return (
            <button
              key={menu.id}
              onClick={() => setSelectedMenuId(menu.id)}
              className={`text-left p-5 rounded-2xl border transition-all relative overflow-hidden flex flex-col justify-between ${
                isActive
                  ? 'bg-[#142924] border-[#D4AF37] shadow-xl shadow-amber-950/50 ring-1 ring-[#D4AF37]'
                  : 'bg-[#142924]/50 border-[#D4AF37]/20 hover:border-[#D4AF37]/50'
              }`}
            >
              {menu.isPopular && (
                <span className="absolute top-0 right-0 bg-[#D4AF37] text-stone-950 text-[10px] font-bold uppercase tracking-wider px-3 py-0.5 rounded-bl-lg">
                  Popular
                </span>
              )}

              <div>
                <h3 className="font-serif text-base sm:text-lg font-bold text-white mb-1">
                  {menu.name}
                </h3>
                <p className="text-xs text-stone-400 line-clamp-2 mb-4 leading-relaxed">
                  {menu.tagline}
                </p>
              </div>

              <div className="pt-3 border-t border-stone-800 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-stone-400 uppercase">Rate Per Head:</span>
                  <div className="text-base font-bold text-amber-200">
                    {settings?.currencySymbol || 'Rs.'} {menu.pricePerPerson.toLocaleString()}
                  </div>
                </div>

                {isChosenInPlanner && (
                  <span className="bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-amber-200 text-[11px] font-bold px-2 py-1 rounded-md flex items-center gap-1">
                    <Check className="w-3 h-3 text-[#D4AF37]" />
                    In Planner
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Menu Full Details & Course Breakdown */}
      {currentMenu && (
        <div className="bg-[#142924]/60 border border-[#D4AF37]/30 rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-10 space-y-10">
          {/* Menu Header Card */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-stone-800 pb-8">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
                <UtensilsCrossed className="w-4 h-4" />
                <span>Banquet Course Breakdown</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                {currentMenu.name}
              </h2>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                {currentMenu.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-[#0B1916] p-4 sm:p-6 rounded-2xl border border-[#D4AF37]/30">
              <div>
                <div className="text-[11px] text-stone-400 uppercase font-medium">All-Inclusive Per Guest</div>
                <div className="text-2xl sm:text-3xl font-serif font-bold text-[#F5E6BE]">
                  {settings?.currencySymbol || 'Rs.'} {currentMenu.pricePerPerson.toLocaleString()}
                  <span className="text-xs font-normal text-stone-400"> / head</span>
                </div>
                <div className="text-[10px] text-stone-400 mt-0.5">
                  Minimum: {currentMenu.minGuests} Guests
                </div>
              </div>

              <button
                onClick={() => handleSelectPackage(currentMenu.id, currentMenu.name)}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B89332] text-[#0B1916] font-bold text-xs shadow-lg hover:scale-105 transition flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-[#0B1916]" />
                <span>Select for Planner</span>
              </button>
            </div>
          </div>

          {/* Courses & Dish Grid */}
          <div className="space-y-10">
            {currentMenu.categories.map((cat, catIdx) => (
              <div key={catIdx} className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] font-bold text-xs">
                    {catIdx + 1}
                  </div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-amber-100">
                    {cat.name}
                  </h3>
                  <div className="flex-1 h-[1px] bg-stone-800" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {cat.items.map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#0B1916]/80 border border-[#D4AF37]/15 rounded-xl p-4 flex flex-col justify-between hover:border-[#D4AF37]/40 transition space-y-3"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-serif text-sm font-bold text-white leading-snug">
                            {item.name}
                          </h4>
                          {getDietaryBadge(item.dietary)}
                        </div>

                        {item.description && (
                          <p className="text-[11px] text-stone-400 leading-relaxed">
                            {item.description}
                          </p>
                        )}
                      </div>

                      <div className="pt-2 border-t border-stone-800/80 flex items-center justify-between text-[11px] text-stone-400">
                        <span className="italic">{item.category}</span>
                        {item.isPopular && (
                          <span className="text-amber-300 font-medium">Chef’s Signature</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Action bar */}
          <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-stone-400 text-center sm:text-left">
              Want custom live counters (Tandoori Chai, Chaat, Live Jalebi)? Configure them easily in our Event Planner.
            </div>

            <button
              onClick={() => handleSelectPackage(currentMenu.id, currentMenu.name)}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#c49f2e] text-stone-950 font-bold text-xs shadow-lg transition"
            >
              Continue with this Menu Package
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
