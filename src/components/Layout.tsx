import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEffect, useState } from 'react';
import { swapAPI } from '../api/client';
import NotificationCenter from './NotificationCenter';
import { useConfirm } from './ConfirmProvider';
import { useToast } from './ToastProvider';
import './Layout.css';

function Layout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [pendingCount, setPendingCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const confirm = useConfirm();
  const toast = useToast();

  const isActive = (path: string) => {
    return location.pathname === path ? 'active' : '';
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const handleLogout = async () => {
    const confirmed = await confirm.confirm({
      variant: 'warning',
      title: 'Logout?',
      message: 'Are you sure you want to logout?',
      confirmText: 'Logout',
      cancelText: 'Cancel',
    });

    if (confirmed) {
      closeMobileMenu();
      logout();
      toast.success('Logged out successfully');
    }
  };

  useEffect(() => {
    const fetchPendingCount = async () => {
      try {
        const { count } = await swapAPI.getPendingRequestsCount();
        setPendingCount(count);
      } catch (error) {
        console.error('Failed to fetch pending requests count:', error);
      }
    };

    fetchPendingCount();
    
    // Refresh count every 30 seconds
    const interval = setInterval(fetchPendingCount, 30000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="layout">
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-brand">
            <h2>🔄 SlotSwapper</h2>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className={`mobile-menu-btn ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <div className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
            <Link to="/dashboard" className={isActive('/dashboard')} onClick={closeMobileMenu}>
              📅 My Calendar
            </Link>
            <Link to="/calendar" className={isActive('/calendar')} onClick={closeMobileMenu}>
              📆 Calendar View
            </Link>
            <Link to="/marketplace" className={isActive('/marketplace')} onClick={closeMobileMenu}>
              🛒 Marketplace
            </Link>
            <Link to="/swap-requests" className={isActive('/swap-requests')} onClick={closeMobileMenu}>
              🔄 Swap Requests
              {pendingCount > 0 && (
                <span className="badge">{pendingCount}</span>
              )}
            </Link>
            <Link to="/swap-history" className={isActive('/swap-history')} onClick={closeMobileMenu}>
              📜 History
            </Link>
            <Link to="/swap-chains" className={isActive('/swap-chains')} onClick={closeMobileMenu}>
              � Multi-Party
            </Link>
            <Link to="/leaderboard" className={isActive('/leaderboard')} onClick={closeMobileMenu}>
              🏆 Leaderboard
            </Link>

            {/* Mobile-only user section */}
            <div className="mobile-user-section">
              <Link to="/profile" className="user-link" onClick={closeMobileMenu}>
                👤 {user?.name}
              </Link>
              <button onClick={handleLogout} className="btn btn-secondary logout-mobile">
                Logout
              </button>
            </div>
          </div>

          <div className="nav-user">
            <NotificationCenter />
            <Link to="/profile" className="user-name">
              👤 {user?.name}
            </Link>
            <button onClick={handleLogout} className="btn btn-secondary">
              Logout
            </button>
          </div>
        </div>
      </nav>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
