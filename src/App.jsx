import React, { useState, useEffect } from 'react';
import HeaderNav from './components/HeaderNav';
import HomePage from './components/HomePage';
import Dashboard from './components/Dashboard';
import UniversitiesView from './components/UniversitiesView';
import ExamsView from './components/ExamsView';
import ScholarshipsView from './components/ScholarshipsView';
import CareerRoadmapsView from './components/CareerRoadmapsView';
import SearchModal from './components/SearchModal';
import LoginModal from './components/LoginModal';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState('');
  
  // Auth state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({ name: 'Rahul Nambiar', email: 'rahul@cet.ac.in', university: 'KTU' });
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loginModalMode, setLoginModalMode] = useState('login');

  // Scroll to top when switching main views
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const handleOpenSearch = (initialQuery = '') => {
    setSearchInitialQuery(initialQuery);
    setIsSearchOpen(true);
  };

  const handleOpenLoginModal = (mode = 'login') => {
    setLoginModalMode(mode);
    setLoginModalOpen(true);
  };

  const handleAuthenticate = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    setActiveTab('dashboard');
  };

  const handleTabChange = (tabId) => {
    if (tabId === 'dashboard' && !isLoggedIn) {
      handleOpenLoginModal('login');
      return;
    }
    setActiveTab(tabId);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-main)' }}>
      {/* Header Navigation */}
      <HeaderNav 
        activeTab={activeTab} 
        setActiveTab={handleTabChange} 
        onOpenSearch={handleOpenSearch}
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        onOpenLoginModal={handleOpenLoginModal}
      />

      {/* Main View Router */}
      <div style={{ flex: 1 }}>
        {activeTab === 'home' && (
          <HomePage 
            setActiveTab={handleTabChange} 
            onOpenSearch={handleOpenSearch} 
          />
        )}

        {activeTab === 'dashboard' && isLoggedIn && (
          <Dashboard 
            onOpenSearch={handleOpenSearch}
            user={user}
            isLoggedIn={isLoggedIn}
          />
        )}

        {activeTab === 'universities' && (
          <UniversitiesView 
            setActiveTab={handleTabChange} 
            isLoggedIn={isLoggedIn}
            onOpenLoginModal={handleOpenLoginModal}
          />
        )}

        {activeTab === 'exams' && (
          <ExamsView 
            onOpenSearch={handleOpenSearch}
          />
        )}

        {activeTab === 'scholarships' && (
          <ScholarshipsView />
        )}

        {activeTab === 'career' && (
          <CareerRoadmapsView />
        )}
      </div>

      {/* Global Command+K Search Modal */}
      <SearchModal 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
        setActiveTab={handleTabChange} 
      />

      {/* Authentication Modal */}
      <LoginModal 
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        initialMode={loginModalMode}
        onAuthenticate={handleAuthenticate}
      />
    </div>
  );
}
