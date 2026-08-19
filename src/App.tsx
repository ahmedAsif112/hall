import React, { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';

// Public Views
import { HomeView } from './components/views/HomeView';
import { EventsView } from './components/views/EventsView';
import { EventDetailView } from './components/views/EventDetailView';
import { DecorationsView } from './components/views/DecorationsView';
import { MenusView } from './components/views/MenusView';
import { EventPlannerView } from './components/views/EventPlannerView';
import { GalleryView } from './components/views/GalleryView';
import { ContactView } from './components/views/ContactView';
import { TrackInquiryView } from './components/views/TrackInquiryView';

// Admin Views
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminDashboard } from './components/admin/AdminDashboard';

const MainContent: React.FC = () => {
  const { currentView, adminUser } = useApp();

  const isAdminView =
    currentView.startsWith('admin-') && currentView !== 'admin-login';

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView />;
      case 'events':
        return <EventsView />;
      case 'event-detail':
        return <EventDetailView />;
      case 'decorations':
        return <DecorationsView />;
      case 'menus':
        return <MenusView />;
      case 'planner':
        return <EventPlannerView />;
      case 'gallery':
        return <GalleryView />;
      case 'contact':
        return <ContactView />;
      case 'track-inquiry':
        return <TrackInquiryView />;
      case 'admin-login':
        return adminUser ? <AdminDashboard /> : <AdminLogin />;
      case 'admin-dashboard':
      case 'admin-events':
      case 'admin-decorations':
      case 'admin-menus':
      case 'admin-inquiries':
      case 'admin-media':
      case 'admin-testimonials':
      case 'admin-settings':
      case 'admin-profile':
        return adminUser ? <AdminDashboard /> : <AdminLogin />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1916] text-stone-100 font-sans selection:bg-[#D4AF37] selection:text-[#0B1916]">
      {/* Hide public navbar on admin pages */}
      {!isAdminView && <Navbar />}

      <main className="flex-1">{renderView()}</main>

      {/* Hide public footer on admin pages */}
      {!isAdminView && <Footer />}

      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}

