import React, { useState, useEffect } from 'react';
import { LoginPage } from './components/LoginPage';
import { Dashboard } from './pages/Dashboard';
import { Configuration } from './pages/Configuration';
import { SCR2 } from './pages/SCR2';
import './App.css';

/**
 * Main App Component
 * 
 * This is the root component of the Aurora application.
 * Handles routing between pages using hash-based routing:
 * 1. Login Page - Default
 * 2. Dashboard Page - #dashboard
 * 3. Configuration (SCR1) Page - #configuration
 * 4. SCR2 Page - #scr2
 */
function App() {
  const [currentPage, setCurrentPage] = useState<'login' | 'dashboard' | 'configuration' | 'scr2'>('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Handle hash-based routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1); // Remove #
      const token = localStorage.getItem('authToken');

      if (!token && hash !== 'login') {
        // Not authenticated, redirect to login
        setCurrentPage('login');
        window.location.hash = '';
        return;
      }

      switch (hash) {
        case 'dashboard':
          setCurrentPage('dashboard');
          break;
        case 'configuration':
        case 'scr1':
          setCurrentPage('configuration');
          break;
        case 'scr2':
          setCurrentPage('scr2');
          break;
        case 'login':
          setCurrentPage('login');
          break;
        default:
          if (token) {
            setCurrentPage('dashboard');
            window.location.hash = 'dashboard';
          } else {
            setCurrentPage('login');
            window.location.hash = '';
          }
      }
    };

    // Check initial hash
    handleHashChange();

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);

    // Check authentication status
    const token = localStorage.getItem('authToken');
    setIsAuthenticated(!!token);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  /**
   * Handle login submission
   */
  const handleLogin = async (credentials: { userId: string; password: string }) => {
    try {
      // Simulate authentication
      // In production, this would call the middleware API: /api/v1/auth/login
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      // Store auth token
      localStorage.setItem('authToken', 'demo-token-' + Date.now());
      setIsAuthenticated(true);
      setCurrentPage('dashboard');
      window.location.hash = 'dashboard';
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  // Render current page based on state
  switch (currentPage) {
    case 'login':
      return (
        <div className="app">
          <LoginPage
            onSubmit={handleLogin}
            onForgotPassword={() => console.log('Forgot password')}
          />
        </div>
      );

    case 'dashboard':
      return (
        <div className="app">
          <Dashboard />
        </div>
      );

    case 'configuration':
      return (
        <div className="app">
          <Configuration />
        </div>
      );

    case 'scr2':
      return (
        <div className="app">
          <SCR2 />
        </div>
      );

    default:
      return (
        <div className="app">
          <LoginPage
            onSubmit={handleLogin}
            onForgotPassword={() => console.log('Forgot password')}
          />
        </div>
      );
  }
}

export default App;
