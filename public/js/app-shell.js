// App Shell - Main Application Orchestrator
// Handles initialization, sidebar interactions, and connection status

class AppShell {
  constructor() {
    this.isDemoMode = this.checkDemoMode();
    this.currentUser = null;
    this.init();
  }

  init() {
    // Set up sidebar interactions
    this.setupSidebar();
    
    // Set up connection status
    this.updateConnectionStatus();
    
    // Set up notifications
    this.setupNotifications();
    
    // Set up utility buttons
    this.setupUtilityButtons();
    
    // Check authentication
    this.checkAuth();
  }

  setupSidebar() {
    const toggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');

    if (!toggle || !sidebar || !backdrop) return;

    // Toggle sidebar on mobile
    toggle.addEventListener('click', () => {
      const isActive = sidebar.classList.toggle('active');
      backdrop.classList.toggle('active');
      toggle.classList.toggle('active');
      document.body.style.overflow = isActive ? 'hidden' : '';
    });

    // Close on backdrop click
    backdrop.addEventListener('click', () => {
      sidebar.classList.remove('active');
      backdrop.classList.remove('active');
      toggle.classList.remove('active');
      document.body.style.overflow = '';
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && sidebar.classList.contains('active')) {
        sidebar.classList.remove('active');
        backdrop.classList.remove('active');
        toggle.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  checkDemoMode() {
    const apiBase = localStorage.getItem('CAMPUS_API_BASE');
    return !apiBase || apiBase === '' || apiBase === 'null' || apiBase === 'undefined';
  }

  updateConnectionStatus() {
    const statusPill = document.getElementById('statusPill');
    const statusDot = document.getElementById('statusDot');
    const statusLabel = document.getElementById('statusLabel');
    const connectionBtn = document.getElementById('apiServerBtn');
    const connectionIcon = document.getElementById('connectionStatusIcon');
    const connectionText = document.getElementById('connectionStatusText');

    if (!statusPill) return;

    if (this.isDemoMode) {
      // Demo Mode
      statusPill.className = 'status-pill status-demo';
      statusLabel.textContent = 'Demo Mode';
      
      if (connectionBtn) {
        connectionIcon.textContent = '📋';
        connectionText.textContent = 'Demo Data';
      }
    } else {
      // Check if connected
      this.checkBackendConnection().then(isConnected => {
        if (isConnected) {
          statusPill.className = 'status-pill status-connected';
          statusLabel.textContent = 'Connected';
          
          if (connectionBtn) {
            connectionIcon.textContent = '✅';
            connectionText.textContent = 'Live Backend';
          }
        } else {
          statusPill.className = 'status-pill status-disconnected';
          statusLabel.textContent = 'Offline';
          
          if (connectionBtn) {
            connectionIcon.textContent = '⚠️';
            connectionText.textContent = 'Disconnected';
          }
        }
      });
    }

    // Status pill click handler
    statusPill.style.cursor = 'pointer';
    statusPill.addEventListener('click', () => {
      this.showConnectionModal();
    });
  }

  async checkBackendConnection() {
    try {
      const apiBase = localStorage.getItem('CAMPUS_API_BASE');
      if (!apiBase) return false;

      const response = await fetch(`${apiBase}/health`, { 
        method: 'GET',
        timeout: 5000 
      });
      
      return response.ok;
    } catch (error) {
      return false;
    }
  }

  showConnectionModal() {
    const current = localStorage.getItem('CAMPUS_API_BASE') || '';
    const message = this.isDemoMode 
      ? 'Currently in Demo Mode. Enter your backend URL to connect to live data.'
      : `Currently connected to: ${current}`;

    const newUrl = prompt(`${message}\n\nEnter Backend URL (or leave blank for Demo Mode):`, current);
    
    if (newUrl !== null) {
      if (newUrl.trim() === '') {
        localStorage.removeItem('CAMPUS_API_BASE');
      } else {
        const cleaned = newUrl.trim().replace(/\/+$/, '');
        localStorage.setItem('CAMPUS_API_BASE', cleaned);
      }
      window.location.reload();
    }
  }

  setupNotifications() {
    const bellBtn = document.getElementById('notifBellBtn');
    const dropdown = document.getElementById('notifDropdown');

    if (!bellBtn || !dropdown) return;

    bellBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('active');
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target) && !bellBtn.contains(e.target)) {
        dropdown.classList.remove('active');
      }
    });

    // Load notifications
    this.loadNotifications();
  }

  async loadNotifications() {
    // TODO: Load actual notifications
    // For now, just show empty state
    const badge = document.getElementById('notifBadge');
    if (badge) {
      badge.style.display = 'none';
    }
  }

  setupUtilityButtons() {
    // Telegram & Settings button
    const telegramBtn = document.getElementById('telegramSettingsBtn');
    if (telegramBtn) {
      telegramBtn.addEventListener('click', () => {
        alert('Telegram & Settings modal - To be implemented');
        // TODO: Open settings modal
      });
    }

    // API Server button
    const apiBtn = document.getElementById('apiServerBtn');
    if (apiBtn) {
      apiBtn.addEventListener('click', () => {
        this.showConnectionModal();
      });
    }

    // User Profile button
    const profileBtn = document.getElementById('userProfileBtn');
    if (profileBtn) {
      profileBtn.addEventListener('click', () => {
        this.showAuthModal();
      });
    }
  }

  showAuthModal() {
    if (!this.currentUser) {
      alert('Login modal - To be implemented\n\nIn Demo Mode, you are logged in as "Demo Student"');
      // TODO: Open login modal
    } else {
      const action = confirm(`Logged in as: ${this.currentUser.fullName}\n\nWant to log out?`);
      if (action) {
        this.logout();
      }
    }
  }

  async checkAuth() {
    if (this.isDemoMode) {
      // Load demo user
      this.currentUser = window.DemoDataHelpers?.getCurrentUser() || null;
      this.updateUserDisplay();
      this.updateRoleBasedNav();
      return;
    }

    // Check real authentication
    const token = localStorage.getItem('campus_access_token');
    if (!token) {
      this.currentUser = null;
      this.updateUserDisplay();
      return;
    }

    try {
      const response = await fetch('/api/v1/auth/me', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      const result = await response.json();
      
      if (result.success && result.data) {
        this.currentUser = result.data;
        window.currentUser = result.data;
        this.updateUserDisplay();
        this.updateRoleBasedNav();
      } else {
        localStorage.removeItem('campus_access_token');
        this.currentUser = null;
        this.updateUserDisplay();
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      this.currentUser = null;
      this.updateUserDisplay();
    }
  }

  updateUserDisplay() {
    const usernameEl = document.getElementById('sidebarUsername');
    if (!usernameEl) return;

    if (this.currentUser) {
      usernameEl.textContent = this.currentUser.fullName || 'User';
    } else {
      usernameEl.textContent = 'Login / Switch';
    }
  }

  updateRoleBasedNav() {
    const roleSection = document.getElementById('roleBasedSection');
    const teacherLink = document.getElementById('teacherNavLink');
    const moderationLink = document.getElementById('moderationNavLink');
    const adminLink = document.getElementById('adminNavLink');

    if (!this.currentUser || !this.currentUser.globalRoles) {
      if (roleSection) roleSection.style.display = 'none';
      return;
    }

    const roles = this.currentUser.globalRoles;
    let hasRoleAccess = false;

    // Check INSTRUCTOR
    if (roles.includes('INSTRUCTOR') || roles.includes('ADMIN')) {
      if (teacherLink) {
        teacherLink.style.display = 'flex';
        hasRoleAccess = true;
      }
    }

    // Check MODERATOR
    if (roles.includes('MODERATOR') || roles.includes('ADMIN')) {
      if (moderationLink) {
        moderationLink.style.display = 'flex';
        hasRoleAccess = true;
      }
    }

    // Check ADMIN
    if (roles.includes('ADMIN')) {
      if (adminLink) {
        adminLink.style.display = 'flex';
        hasRoleAccess = true;
      }
    }

    // Show role section if user has any role-based access
    if (roleSection) {
      roleSection.style.display = hasRoleAccess ? 'block' : 'none';
    }
  }

  logout() {
    localStorage.removeItem('campus_access_token');
    this.currentUser = null;
    window.currentUser = null;
    this.updateUserDisplay();
    this.updateRoleBasedNav();
    
    // Redirect to dashboard
    if (window.router) {
      window.router.navigateTo('dashboard');
    }
  }
}

// Initialize app shell when DOM is ready
let appShell;
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    appShell = new AppShell();
    window.appShell = appShell;
  });
} else {
  appShell = new AppShell();
  window.appShell = appShell;
}
