import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { VENUE_ADDONS } from '../../data/addons';
import confetti from 'canvas-confetti';
import {
  Calculator,
  Calendar,
  Clock,
  Crown,
  Users,
  Sparkles,
  UtensilsCrossed,
  Plus,
  Check,
  MessageCircle,
  ShieldCheck,
  Send,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  FileText,
  DollarSign,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';

const EVENT_TYPES = [
  'Barat',
  'Walima',
  'Mehndi',
  'Nikah',
  'Engagement',
  'Birthday & Reception',
  'Corporate Gala',
  'Qawwali Night',
];

export const EventPlannerView: React.FC = () => {
  const {
    planner,
    updatePlanner,
    calculatedSummary,
    settings,
    decorations,
    menus,
    generateWhatsAppLink,
    submitBookingInquiry,
    notifySuccess,
    notifyError,
    setCurrentView,
    trackedInquiryRef,
  } = useApp();

  const [activeStep, setActiveStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSummaryModal, setShowSummaryModal] = useState(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<any>(null);

  const {
    hallRent,
    menuCost,
    decorCost,
    addonsCost,
    subtotal,
    taxAmount,
    grandTotal,
    hallObj,
    decorObj,
    menuObj,
  } = calculatedSummary;

  const currency = settings?.currencySymbol || 'Rs.';

  const toggleAddon = (addonId: string) => {
    const exists = planner.selectedAddonIds.includes(addonId);
    if (exists) {
      updatePlanner({
        selectedAddonIds: planner.selectedAddonIds.filter((id) => id !== addonId),
      });
    } else {
      updatePlanner({
        selectedAddonIds: [...planner.selectedAddonIds, addonId],
      });
    }
  };

  const toggleDish = (dishName: string) => {
    const exists = planner.selectedDishes.includes(dishName);
    if (exists) {
      updatePlanner({
        selectedDishes: planner.selectedDishes.filter((d) => d !== dishName),
      });
    } else {
      updatePlanner({
        selectedDishes: [...planner.selectedDishes, dishName],
      });
    }
  };

  const handleFinalSubmit = async () => {
    if (!planner.clientName.trim() || !planner.clientPhone.trim()) {
      notifyError('Please provide your name and phone number to proceed.');
      setActiveStep(5);
      return;
    }

    setIsSubmitting(true);
    try {
      const inq = await submitBookingInquiry();
      setSubmittedInquiry(inq);
      setShowSummaryModal(true);

      // Trigger Confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#D4AF37', '#F5E6BE', '#10b981', '#ffffff'],
        });
      } catch {}

      notifySuccess('Event details logged successfully! You can now send to WhatsApp.');
    } catch (err: any) {
      notifyError(err.message || 'Failed to submit booking inquiry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOpenWhatsApp = () => {
    const link = generateWhatsAppLink();
    window.open(link, '_blank');
  };

  const tableEstimate = Math.ceil(planner.guestCount / 10);

  return (
    <div className="bg-[#0B1916] text-stone-100 min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#142924] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-wider text-amber-200">
          <Calculator className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Interactive Wedding & Banquet Builder</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white">
          Plan Your Event & Instant Quotation
        </h1>
        <p className="text-sm text-stone-400 max-w-2xl mx-auto">
          Customize every element of your celebration — from hall and guest count to stage decor,
          Mughlai menu, and VIP entries — with live pricing estimates.
        </p>
      </div>

      {/* Step Progress Indicator */}
      <div className="mb-10 max-w-3xl mx-auto">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-stone-800 -translate-y-1/2 -z-0" />
          <div
            className="absolute top-1/2 left-0 h-[2px] bg-[#D4AF37] -translate-y-1/2 -z-0 transition-all duration-500"
            style={{ width: `${((activeStep - 1) / 4) * 100}%` }}
          />

          {[
            { step: 1, label: 'Event Basics' },
            { step: 2, label: 'Guest Count' },
            { step: 3, label: 'Stage Decor' },
            { step: 4, label: 'Banquet Menu' },
            { step: 5, label: 'Add-ons & Details' },
          ].map((item) => {
            const isDone = activeStep > item.step;
            const isCurrent = activeStep === item.step;

            return (
              <button
                key={item.step}
                onClick={() => setActiveStep(item.step)}
                className="relative z-10 flex flex-col items-center group cursor-pointer focus:outline-none"
              >
                <div
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm transition-all duration-300 ${
                    isCurrent
                      ? 'bg-[#D4AF37] text-stone-950 ring-4 ring-[#D4AF37]/30 scale-110 shadow-lg'
                      : isDone
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#142924] border border-stone-700 text-stone-400'
                  }`}
                >
                  {isDone ? <Check className="w-4 h-4" /> : item.step}
                </div>
                <span
                  className={`text-[10px] sm:text-xs font-semibold mt-1.5 hidden sm:block ${
                    isCurrent ? 'text-amber-200' : 'text-stone-400'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Form Steps + Sticky Cost Breakdown Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 8 Cols: Active Step Form Controls */}
        <div className="lg:col-span-8 space-y-6">
          {/* STEP 1: EVENT BASICS */}
          {activeStep === 1 && (
            <div className="bg-[#142924]/70 border border-[#D4AF37]/30 rounded-3xl p-6 sm:p-8 space-y-6 backdrop-blur-sm animate-in fade-in duration-300">
              <div className="border-b border-stone-800 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                  Step 1 of 5
                </span>
                <h2 className="font-serif text-2xl font-bold text-white mt-1">
                  Event Category, Date & Banquet Hall
                </h2>
              </div>

              {/* Event Type Selection */}
              <div className="space-y-3">
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-200">
                  Select Celebration Type:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {EVENT_TYPES.map((type) => {
                    const isSelected = planner.eventType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => updatePlanner({ eventType: type })}
                        className={`p-3 rounded-xl text-xs font-semibold text-center transition ${
                          isSelected
                            ? 'bg-[#D4AF37] text-stone-950 font-bold shadow-md shadow-amber-500/20'
                            : 'bg-[#0B1916] text-stone-300 hover:bg-[#1f3d36] border border-[#D4AF37]/20'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date & Time Slot Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300">
                    Event Date:
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={planner.eventDate}
                      onChange={(e) => updatePlanner({ eventDate: e.target.value })}
                      className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300">
                    Time Slot:
                  </label>
                  <select
                    value={planner.timeSlot}
                    onChange={(e) => updatePlanner({ timeSlot: e.target.value as any })}
                    className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="Lunch (12:00 PM - 4:00 PM)">
                      Lunch / Afternoon (12:00 PM - 4:00 PM)
                    </option>
                    <option value="Dinner (7:30 PM - 11:30 PM)">
                      Dinner / Evening (7:30 PM - 11:30 PM)
                    </option>
                  </select>
                </div>
              </div>

              {/* Hall Selection Cards */}
              <div className="space-y-3 pt-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-200">
                  Select Venue / Hall Space:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {settings?.halls?.map((hall) => {
                    const isSelected = planner.hallId === hall.id;
                    return (
                      <div
                        key={hall.id}
                        onClick={() => updatePlanner({ hallId: hall.id })}
                        className={`p-4 rounded-2xl border cursor-pointer transition flex flex-col justify-between ${
                          isSelected
                            ? 'bg-[#1f3d36] border-[#D4AF37] shadow-lg ring-1 ring-[#D4AF37]'
                            : 'bg-[#0B1916] border-stone-800 hover:border-[#D4AF37]/40'
                        }`}
                      >
                        <div className="space-y-1.5">
                          <h4 className="font-serif text-sm font-bold text-white">
                            {hall.name}
                          </h4>
                          <div className="text-[11px] text-stone-400">
                            Capacity: {hall.capacity}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-stone-800/80 mt-3 flex items-center justify-between">
                          <span className="text-xs font-bold text-amber-200">
                            {currency} {hall.baseRent.toLocaleString()}
                          </span>
                          {isSelected ? (
                            <span className="w-5 h-5 rounded-full bg-[#D4AF37] text-stone-950 flex items-center justify-center">
                              <Check className="w-3.5 h-3.5" />
                            </span>
                          ) : (
                            <span className="w-5 h-5 rounded-full border border-stone-600" />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveStep(2)}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B89332] text-[#0B1916] font-bold text-xs flex items-center gap-2 shadow-md hover:scale-105 transition"
                >
                  <span>Next: Guest Count</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: GUEST COUNT */}
          {activeStep === 2 && (
            <div className="bg-[#142924]/70 border border-[#D4AF37]/30 rounded-3xl p-6 sm:p-8 space-y-6 backdrop-blur-sm animate-in fade-in duration-300">
              <div className="border-b border-stone-800 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                  Step 2 of 5
                </span>
                <h2 className="font-serif text-2xl font-bold text-white mt-1">
                  Expected Guest Count & Seating
                </h2>
              </div>

              <div className="bg-[#0B1916] p-6 sm:p-8 rounded-2xl border border-[#D4AF37]/25 space-y-6">
                <div className="text-center space-y-2">
                  <span className="text-xs text-stone-400 uppercase tracking-wider">
                    Total Estimated Guests
                  </span>
                  <div className="font-serif text-4xl sm:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-[#F5E6BE] to-[#D4AF37]">
                    {planner.guestCount}
                    <span className="text-lg sm:text-2xl font-normal text-stone-400"> Guests</span>
                  </div>
                  <div className="text-xs text-amber-200/90 font-medium">
                    Approx. {tableEstimate} Round Banquet Tables (10 Persons / Table)
                  </div>
                </div>

                {/* Range Slider */}
                <div className="space-y-2">
                  <input
                    type="range"
                    min={100}
                    max={1500}
                    step={25}
                    value={planner.guestCount}
                    onChange={(e) => updatePlanner({ guestCount: Number(e.target.value) })}
                    className="w-full h-2.5 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
                  />
                  <div className="flex justify-between text-[11px] text-stone-400 font-mono">
                    <span>100 Guests</span>
                    <span>500 Guests</span>
                    <span>1,000 Guests</span>
                    <span>1,500 Guests</span>
                  </div>
                </div>

                {/* Quick Preset Buttons */}
                <div className="space-y-2">
                  <div className="text-[11px] text-stone-400 uppercase font-semibold">
                    Quick Selections:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[200, 350, 500, 700, 950, 1200].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => updatePlanner({ guestCount: num })}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                          planner.guestCount === num
                            ? 'bg-[#D4AF37] text-stone-950'
                            : 'bg-[#142924] text-stone-300 hover:bg-[#1f3d36] border border-stone-800'
                        }`}
                      >
                        {num} Guests
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setActiveStep(1)}
                  className="px-5 py-2.5 rounded-xl bg-[#0B1916] text-stone-300 border border-stone-700 text-xs font-semibold flex items-center gap-1.5"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveStep(3)}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B89332] text-[#0B1916] font-bold text-xs flex items-center gap-2 shadow-md hover:scale-105 transition"
                >
                  <span>Next: Stage & Decor</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: STAGE & DECOR SELECTION */}
          {activeStep === 3 && (
            <div className="bg-[#142924]/70 border border-[#D4AF37]/30 rounded-3xl p-6 sm:p-8 space-y-6 backdrop-blur-sm animate-in fade-in duration-300">
              <div className="border-b border-stone-800 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                  Step 3 of 5
                </span>
                <h2 className="font-serif text-2xl font-bold text-white mt-1">
                  Stage & Themed Decoration
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {decorations.map((decor) => {
                  const isSelected = planner.selectedDecorId === decor.id;
                  return (
                    <div
                      key={decor.id}
                      onClick={() => updatePlanner({ selectedDecorId: decor.id })}
                      className={`p-4 rounded-2xl border cursor-pointer transition flex flex-col justify-between space-y-3 ${
                        isSelected
                          ? 'bg-[#1f3d36] border-[#D4AF37] shadow-xl ring-2 ring-[#D4AF37]'
                          : 'bg-[#0B1916] border-stone-800 hover:border-[#D4AF37]/40'
                      }`}
                    >
                      <div className="relative h-40 rounded-xl overflow-hidden">
                        <img
                          src={decor.images[0]}
                          alt={decor.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 left-2 bg-[#0B1916]/80 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-bold text-[#D4AF37]">
                          {decor.category}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-serif text-sm font-bold text-white mb-1">
                          {decor.name}
                        </h4>
                        <p className="text-[11px] text-stone-400 line-clamp-2 leading-relaxed">
                          {decor.description}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-stone-800 flex items-center justify-between">
                        <div>
                          <div className="text-[10px] text-stone-400 uppercase">Package Price</div>
                          <div className="text-sm font-bold text-amber-200">
                            {currency} {decor.price.toLocaleString()}
                          </div>
                        </div>

                        {isSelected ? (
                          <span className="px-3 py-1 bg-[#D4AF37] text-stone-950 rounded-lg text-xs font-bold flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" />
                            Selected
                          </span>
                        ) : (
                          <span className="px-3 py-1 bg-[#142924] text-stone-300 rounded-lg text-xs font-semibold border border-stone-700">
                            Select
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setActiveStep(2)}
                  className="px-5 py-2.5 rounded-xl bg-[#0B1916] text-stone-300 border border-stone-700 text-xs font-semibold flex items-center gap-1.5"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveStep(4)}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B89332] text-[#0B1916] font-bold text-xs flex items-center gap-2 shadow-md hover:scale-105 transition"
                >
                  <span>Next: Banquet Menu</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: BANQUET MENU SELECTION */}
          {activeStep === 4 && (
            <div className="bg-[#142924]/70 border border-[#D4AF37]/30 rounded-3xl p-6 sm:p-8 space-y-6 backdrop-blur-sm animate-in fade-in duration-300">
              <div className="border-b border-stone-800 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                  Step 4 of 5
                </span>
                <h2 className="font-serif text-2xl font-bold text-white mt-1">
                  Select Banquet Catering Package
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {menus.map((m) => {
                  const isSelected = planner.selectedMenuId === m.id;
                  return (
                    <div
                      key={m.id}
                      onClick={() => updatePlanner({ selectedMenuId: m.id })}
                      className={`p-4 rounded-2xl border cursor-pointer transition flex flex-col justify-between ${
                        isSelected
                          ? 'bg-[#1f3d36] border-[#D4AF37] shadow-xl ring-2 ring-[#D4AF37]'
                          : 'bg-[#0B1916] border-stone-800 hover:border-[#D4AF37]/40'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <h4 className="font-serif text-sm font-bold text-white">
                          {m.name}
                        </h4>
                        <p className="text-[11px] text-stone-400 line-clamp-2">
                          {m.tagline}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-stone-800 mt-3 flex items-center justify-between">
                        <span className="text-xs font-bold text-amber-200">
                          {currency} {m.pricePerPerson.toLocaleString()} / head
                        </span>
                        {isSelected ? (
                          <span className="w-5 h-5 rounded-full bg-[#D4AF37] text-stone-950 flex items-center justify-center">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                        ) : (
                          <span className="w-5 h-5 rounded-full border border-stone-600" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Highlight Dishes Preview */}
              {menuObj && (
                <div className="bg-[#0B1916] p-5 rounded-2xl border border-[#D4AF37]/20 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-200">
                      Dishes Included in {menuObj.name}:
                    </span>
                    <span className="text-[11px] text-stone-400">Click to highlight favorites</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {menuObj.categories.flatMap((c) => c.items).map((dish) => {
                      const isHighlighted = planner.selectedDishes.includes(dish.name);
                      return (
                        <div
                          key={dish.id}
                          onClick={() => toggleDish(dish.name)}
                          className={`p-2.5 rounded-xl border text-xs cursor-pointer transition flex items-center justify-between ${
                            isHighlighted
                              ? 'bg-[#142924] border-[#D4AF37] text-amber-100 font-semibold'
                              : 'bg-stone-900/60 border-stone-800 text-stone-300 hover:border-stone-700'
                          }`}
                        >
                          <span className="truncate">{dish.name}</span>
                          {isHighlighted && <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setActiveStep(3)}
                  className="px-5 py-2.5 rounded-xl bg-[#0B1916] text-stone-300 border border-stone-700 text-xs font-semibold flex items-center gap-1.5"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveStep(5)}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B89332] text-[#0B1916] font-bold text-xs flex items-center gap-2 shadow-md hover:scale-105 transition"
                >
                  <span>Next: VIP Add-ons & Contact</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: VIP ADDONS & CLIENT DETAILS */}
          {activeStep === 5 && (
            <div className="bg-[#142924]/70 border border-[#D4AF37]/30 rounded-3xl p-6 sm:p-8 space-y-6 backdrop-blur-sm animate-in fade-in duration-300">
              <div className="border-b border-stone-800 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                  Step 5 of 5
                </span>
                <h2 className="font-serif text-2xl font-bold text-white mt-1">
                  VIP Add-ons & Your Booking Details
                </h2>
              </div>

              {/* Add-ons Checklist */}
              <div className="space-y-3">
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-200">
                  Select Special VIP Amenities:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {VENUE_ADDONS.map((addon) => {
                    const isSelected = planner.selectedAddonIds.includes(addon.id);
                    return (
                      <div
                        key={addon.id}
                        onClick={() => toggleAddon(addon.id)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition flex items-start gap-3 ${
                          isSelected
                            ? 'bg-[#1f3d36] border-[#D4AF37] text-white'
                            : 'bg-[#0B1916] border-stone-800 text-stone-300 hover:border-stone-700'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-md mt-0.5 shrink-0 flex items-center justify-center border transition ${
                            isSelected
                              ? 'bg-[#D4AF37] border-[#D4AF37] text-stone-950'
                              : 'border-stone-600 bg-transparent'
                          }`}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5" />}
                        </div>

                        <div className="flex-1 space-y-1">
                          <div className="font-serif text-xs font-bold text-white">
                            {addon.name}
                          </div>
                          <div className="text-[10px] text-stone-400 leading-tight">
                            {addon.description}
                          </div>
                          <div className="text-xs font-bold text-amber-200 pt-1">
                            +{currency} {addon.price.toLocaleString()}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Client Contact Inputs */}
              <div className="space-y-4 pt-4 border-t border-stone-800">
                <label className="block text-xs font-semibold uppercase tracking-wider text-amber-200">
                  Guest Contact Information:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-[11px] text-stone-400">Full Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Barrister Tariq Mehmood"
                      value={planner.clientName}
                      onChange={(e) => updatePlanner({ clientName: e.target.value })}
                      className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[11px] text-stone-400">WhatsApp / Phone *</label>
                    <input
                      type="tel"
                      placeholder="e.g. +92 300 1234567"
                      value={planner.clientPhone}
                      onChange={(e) => updatePlanner({ clientPhone: e.target.value })}
                      className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="block text-[11px] text-stone-400">Email Address (Optional)</label>
                    <input
                      type="email"
                      placeholder="e.g. tariq@domain.com"
                      value={planner.clientEmail}
                      onChange={(e) => updatePlanner({ clientEmail: e.target.value })}
                      className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="block text-[11px] text-stone-400">
                      Special Requests / Seating Notes
                    </label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Need 12 VIP family sofas right by the stage and special cold-mist entrance."
                      value={planner.additionalNotes}
                      onChange={(e) => updatePlanner({ additionalNotes: e.target.value })}
                      className="w-full bg-[#0B1916] border border-[#D4AF37]/30 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setActiveStep(4)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#0B1916] text-stone-300 border border-stone-700 text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <button
                  type="button"
                  onClick={handleFinalSubmit}
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E6C665] to-[#B89332] text-[#0B1916] font-bold text-sm tracking-wide shadow-xl hover:scale-105 transition flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-[#0B1916]" />
                  <span>{isSubmitting ? 'Logging Details...' : 'Review & Send on WhatsApp'}</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right 4 Cols: STICKY LIVE COST ESTIMATE PANEL */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#142924]/80 border border-[#D4AF37]/40 rounded-3xl p-6 space-y-6 sticky top-28 backdrop-blur-md shadow-2xl">
            <div className="border-b border-stone-800 pb-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold">
                  Live Quotation Engine
                </span>
                <h3 className="font-serif text-lg font-bold text-white mt-0.5">
                  Cost Breakdown
                </h3>
              </div>
              <Crown className="w-5 h-5 text-[#D4AF37]" />
            </div>

            {/* Quick Summary Pill */}
            <div className="bg-[#0B1916] p-3 rounded-xl border border-stone-800 text-xs space-y-1">
              <div className="flex justify-between text-stone-300">
                <span>Event:</span>
                <span className="font-semibold text-amber-200">{planner.eventType}</span>
              </div>
              <div className="flex justify-between text-stone-300">
                <span>Date:</span>
                <span className="font-semibold text-white">{planner.eventDate}</span>
              </div>
              <div className="flex justify-between text-stone-300">
                <span>Guests:</span>
                <span className="font-semibold text-white">{planner.guestCount} Persons</span>
              </div>
            </div>

            {/* Itemized Calculations */}
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between text-stone-300">
                <div>
                  <div>Hall Base Rent</div>
                  <div className="text-[10px] text-stone-500">{hallObj?.name}</div>
                </div>
                <span className="font-semibold text-white">
                  {currency} {hallRent.toLocaleString()}
                </span>
              </div>

              <div className="flex items-center justify-between text-stone-300">
                <div>
                  <div>Banquet Catering</div>
                  <div className="text-[10px] text-stone-500">
                    {planner.guestCount} x {currency} {menuObj?.pricePerPerson.toLocaleString()}
                  </div>
                </div>
                <span className="font-semibold text-white">
                  {currency} {menuCost.toLocaleString()}
                </span>
              </div>

              <div className="flex items-center justify-between text-stone-300">
                <div>
                  <div>Stage & Ambience</div>
                  <div className="text-[10px] text-stone-500 truncate max-w-[150px]">
                    {decorObj?.name || 'Standard'}
                  </div>
                </div>
                <span className="font-semibold text-white">
                  {currency} {decorCost.toLocaleString()}
                </span>
              </div>

              {addonsCost > 0 && (
                <div className="flex items-center justify-between text-stone-300">
                  <div>
                    <div>VIP Amenities</div>
                    <div className="text-[10px] text-stone-500">
                      {planner.selectedAddonIds.length} Add-on(s)
                    </div>
                  </div>
                  <span className="font-semibold text-white">
                    {currency} {addonsCost.toLocaleString()}
                  </span>
                </div>
              )}

              <div className="pt-2 border-t border-stone-800 flex items-center justify-between text-stone-400">
                <span>Subtotal</span>
                <span>{currency} {subtotal.toLocaleString()}</span>
              </div>

              <div className="flex items-center justify-between text-stone-400">
                <span>Govt Taxes ({settings?.taxRatePercentage || 5}%)</span>
                <span>{currency} {taxAmount.toLocaleString()}</span>
              </div>
            </div>

            {/* Grand Total Highlight */}
            <div className="pt-4 border-t border-[#D4AF37]/30 bg-gradient-to-br from-[#0B1916] to-[#142924] p-4 rounded-2xl border border-[#D4AF37]/20 text-center space-y-1">
              <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-semibold">
                Estimated Total Investment
              </span>
              <div className="font-serif text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-[#F5E6BE] to-[#D4AF37]">
                {currency} {grandTotal.toLocaleString()}
              </div>
              <span className="text-[10px] text-stone-400 block">
                *(Subject to final menu dish customizations and date availability)*
              </span>
            </div>

            <button
              onClick={handleFinalSubmit}
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E6C665] to-[#B89332] text-[#0B1916] font-bold text-xs tracking-wide shadow-lg hover:scale-102 transition flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#0B1916]" />
              <span>Send Quotation to WhatsApp</span>
            </button>
          </div>
        </div>
      </div>

      {/* SELECTION SUMMARY & WHATSAPP MODAL */}
      {showSummaryModal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-[#0B1916] border border-[#D4AF37] rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative my-8">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-emerald-900/60 border border-emerald-500/50 flex items-center justify-center text-emerald-400 mx-auto">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-white">
                Booking Details Logged!
              </h3>
              <p className="text-xs text-stone-400">
                Your event inquiry reference number is{' '}
                <span className="text-[#D4AF37] font-mono font-bold">
                  {submittedInquiry?.refNumber || trackedInquiryRef || 'ALM-2026'}
                </span>
              </p>
            </div>

            {/* Structured Card Preview */}
            <div className="bg-[#142924] border border-[#D4AF37]/30 rounded-2xl p-5 space-y-4 text-xs">
              <div className="border-b border-stone-800 pb-3 flex justify-between items-center">
                <span className="font-serif font-bold text-white text-sm">
                  {planner.eventType} Celebration
                </span>
                <span className="text-amber-200 font-medium">{planner.eventDate}</span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-stone-300">
                <div>
                  <span className="text-stone-500 block text-[10px]">GUEST COUNT</span>
                  <span className="font-semibold text-white">{planner.guestCount} Guests</span>
                </div>
                <div>
                  <span className="text-stone-500 block text-[10px]">VENUE SPACE</span>
                  <span className="font-semibold text-white">{hallObj?.name}</span>
                </div>
                <div>
                  <span className="text-stone-500 block text-[10px]">STAGE DECOR</span>
                  <span className="font-semibold text-white truncate block">
                    {decorObj?.name || 'Standard Setup'}
                  </span>
                </div>
                <div>
                  <span className="text-stone-500 block text-[10px]">BANQUET MENU</span>
                  <span className="font-semibold text-white truncate block">
                    {menuObj?.name || 'Custom Menu'}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-stone-800 flex justify-between items-center">
                <span className="text-stone-400">Estimated Total:</span>
                <span className="font-serif text-lg font-bold text-amber-200">
                  {currency} {grandTotal.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleOpenWhatsApp}
                className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-xl flex items-center justify-center gap-2 hover:scale-102 transition"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>Send Details on WhatsApp</span>
              </button>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowSummaryModal(false);
                    setCurrentView('track-inquiry');
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-[#142924] border border-[#D4AF37]/30 text-amber-200 text-xs font-semibold hover:bg-[#1f3d36] transition"
                >
                  Track Inquiry Status
                </button>

                <button
                  onClick={() => setShowSummaryModal(false)}
                  className="px-4 py-2.5 rounded-xl bg-stone-800 text-stone-300 hover:text-white text-xs font-semibold transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
