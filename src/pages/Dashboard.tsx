import React, { useState } from 'react';
import { AppHeader } from '../components/AppHeader';
import { NavigationBar } from '../components/NavigationBar';
import { Card } from '../components/Card';
import './Dashboard.css';

/**
 * Dashboard/Landing Page Component
 * 
 * This is the main landing page shown to users after successful login.
 * Features:
 * - Application header with search and user actions
 * - Navigation bar with primary menu items
 * - Dashboard content area with informational cards
 * - WCAG 2.2 Level AA compliant
 */
export const Dashboard: React.FC = () => {
  const [searchValue, setSearchValue] = useState('');

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
    console.log('Search:', value);
  };

  const handleHelpClick = () => {
    console.log('Help clicked');
  };

  const handleLanguageSelect = () => {
    console.log('Language selected');
  };

  const handleUserProfileClick = () => {
    console.log('User profile clicked');
  };

  const handleNavItemClick = (label: string) => {
    console.log('Navigation item clicked:', label);
    // Navigate using hash-based routing
    if (label === 'Configuration') {
      window.location.hash = 'configuration';
    }
  };

  const handleRecentlyUsedClick = () => {
    console.log('Recently Used clicked');
  };

  const navigationItems = [
    { label: 'Solutions', hasDropdown: true, onClick: () => handleNavItemClick('Solutions') },
    { label: 'Configuration', hasDropdown: true, onClick: () => handleNavItemClick('Configuration') },
    { label: 'Actions', hasDropdown: true, onClick: () => handleNavItemClick('Actions') },
    { label: 'Custom Code', hasDropdown: true, onClick: () => handleNavItemClick('Custom Code') },
    { label: 'Monitoring', hasDropdown: true, onClick: () => handleNavItemClick('Monitoring') },
    { label: 'Settings', hasDropdown: true, onClick: () => handleNavItemClick('Settings') },
  ];

  return (
    <div className="aurora-dashboard">
      <AppHeader
        appName="AURORA"
        searchValue={searchValue}
        onSearchChange={handleSearchChange}
        onHelpClick={handleHelpClick}
        onLanguageSelect={handleLanguageSelect}
        onUserProfileClick={handleUserProfileClick}
      />

      <NavigationBar
        navItems={navigationItems}
        onRecentlyUsedClick={handleRecentlyUsedClick}
      />

      <main className="aurora-dashboard__main">
        <div className="aurora-dashboard__content">
          {/* Top Row - Two smaller cards side by side */}
          <div className="aurora-dashboard__row">
            <Card 
              className="aurora-dashboard__card aurora-dashboard__card--half"
              onClick={() => window.location.hash = 'configuration'}
              style={{ cursor: 'pointer' }}
            >
              requires immediate attention
            </Card>
            <Card 
              className="aurora-dashboard__card aurora-dashboard__card--half"
              onClick={() => window.location.hash = 'scr2'}
              style={{ cursor: 'pointer' }}
            >
              previous items worked on
            </Card>
          </div>

          {/* Middle Row - Full width card */}
          <div className="aurora-dashboard__row">
            <Card 
              className="aurora-dashboard__card aurora-dashboard__card--full"
              onClick={() => window.location.hash = 'configuration'}
              style={{ cursor: 'pointer' }}
            >
              monitors
            </Card>
          </div>

          {/* Bottom Row - Full width card */}
          <div className="aurora-dashboard__row">
            <Card 
              className="aurora-dashboard__card aurora-dashboard__card--full"
              onClick={() => window.location.hash = 'scr2'}
              style={{ cursor: 'pointer' }}
            >
              reports
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

