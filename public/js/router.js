// Client-Side Router for Single-View Navigation
// Handles view switching, URL updates, and navigation state

class Router {
  constructor() {
    this.currentView = 'dashboard';
    this.views = {
      dashboard: { title: 'Dashboard', permission: null },
      groups: { title: 'Assignments & Groups', permission: null },
      materials: { title: 'Learning Materials', permission: null },
      archive: { title: 'Past Exams Archive', permission: null },
      quizzes: { title: 'Quizzes & Practice', permission: null },
      blog: { title: 'Community Blog', permission: null },
      ai: { title: 'AI Assistant', permission: null },
      teacher: { title: 'Instructor Console', permission: 'INSTRUCTOR' },
      moderation: { title: 'Moderation Queue', permission: 'MODERATOR' },
      admin: { title: 'Admin Analytics', permission: 'ADMIN' }
    };
    
    this.init();
  }

  init() {
    // Set up nav link click handlers
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const view = link.dataset.view;
        this.navigateTo(view);
        
        // Close mobile sidebar
        if (window.innerWidth <= 768) {
          this.closeMobileSidebar();
        }
      });
    });

    // Handle browser back/forward
    window.addEventListener('popstate', (e) => {
      if (e.state && e.state.view) {
        this.loadView(e.state.view, false);
      }
    });

    // Load initial view from URL or default to dashboard
    const hash = window.location.hash.slice(1) || 'dashboard';
    this.navigateTo(hash, false);
  }

  navigateTo(viewName, pushState = true) {
    // Check if view exists
    if (!this.views[viewName]) {
      console.warn(`View "${viewName}" not found, defaulting to dashboard`);
      viewName = 'dashboard';
    }

    // Check permissions
    if (!this.hasPermission(viewName)) {
      this.showAccessDenied(viewName);
      return;
    }

    // Load the view
    this.loadView(viewName, pushState);
  }

  loadView(viewName, pushState = true) {
    // Update current view
    this.currentView = viewName;

    // Update URL
    if (pushState) {
      window.history.pushState({ view: viewName }, '', `#${viewName}`);
    }

    // Update page title
    this.updatePageTitle(viewName);

    // Update active nav link
    this.updateActiveNavLink(viewName);

    // Render the view
    this.renderView(viewName);
  }

  updatePageTitle(viewName) {
    const title = this.views[viewName]?.title || 'Dashboard';
    const pageTitleEl = document.getElementById('pageTitle');
    if (pageTitleEl) {
      pageTitleEl.textContent = title;
    }
  }

  updateActiveNavLink(viewName) {
    // Remove active class from all links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
    });

    // Add active class to current link
    const activeLink = document.querySelector(`.nav-link[data-view="${viewName}"]`);
    if (activeLink) {
      activeLink.classList.add('active');
    }
  }

  renderView(viewName) {
    const mainContent = document.getElementById('mainContent');
    if (!mainContent) return;

    // Show loading state
    mainContent.innerHTML = '<div class="view-loading">Loading...</div>';

    // Load the appropriate view
    setTimeout(() => {
      switch (viewName) {
        case 'dashboard':
          this.renderDashboard();
          break;
        case 'groups':
          this.renderGroups();
          break;
        case 'materials':
          this.renderMaterials();
          break;
        case 'archive':
          this.renderArchive();
          break;
        case 'quizzes':
          this.renderQuizzes();
          break;
        case 'blog':
          this.renderBlog();
          break;
        case 'ai':
          this.renderAI();
          break;
        case 'teacher':
          this.renderTeacher();
          break;
        case 'moderation':
          this.renderModeration();
          break;
        case 'admin':
          this.renderAdmin();
          break;
        default:
          this.renderDashboard();
      }
    }, 100);
  }

  hasPermission(viewName) {
    const requiredPermission = this.views[viewName]?.permission;
    if (!requiredPermission) return true;

    // Get current user
    const currentUser = window.currentUser || window.DemoDataHelpers?.getCurrentUser();
    if (!currentUser) return false;

    // Check if user has required role
    const roles = currentUser.globalRoles || [];
    
    // Map permissions to roles
    const permissionMap = {
      'INSTRUCTOR': ['INSTRUCTOR', 'ADMIN'],
      'MODERATOR': ['MODERATOR', 'ADMIN'],
      'ADMIN': ['ADMIN']
    };

    const allowedRoles = permissionMap[requiredPermission] || [];
    return roles.some(role => allowedRoles.includes(role));
  }

  showAccessDenied(viewName) {
    const mainContent = document.getElementById('mainContent');
    const title = this.views[viewName]?.title || 'this section';
    
    mainContent.innerHTML = `
      <div class="access-denied">
        <div class="access-denied-icon">🔒</div>
        <h2>Access Denied</h2>
        <p>You don't have permission to access ${title}.</p>
        <p class="access-denied-hint">This section requires special privileges.</p>
        <button class="btn btn-primary" onclick="router.navigateTo('dashboard')">
          Go to Dashboard
        </button>
      </div>
    `;
  }

  closeMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    
    if (sidebar) sidebar.classList.remove('active');
    if (backdrop) backdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  // View rendering methods (will be implemented)
  renderDashboard() {
    if (window.DashboardView) {
      window.DashboardView.render();
    } else {
      document.getElementById('mainContent').innerHTML = '<div>Dashboard view loading...</div>';
    }
  }

  renderGroups() {
    if (window.GroupsView) {
      window.GroupsView.render();
    } else {
      document.getElementById('mainContent').innerHTML = '<div>Groups view loading...</div>';
    }
  }

  renderMaterials() {
    if (window.MaterialsView) {
      window.MaterialsView.render();
    } else {
      document.getElementById('mainContent').innerHTML = '<div>Materials view loading...</div>';
    }
  }

  renderArchive() {
    if (window.ArchiveView) {
      window.ArchiveView.render();
    } else {
      document.getElementById('mainContent').innerHTML = '<div>Archive view loading...</div>';
    }
  }

  renderQuizzes() {
    if (window.QuizzesView) {
      window.QuizzesView.render();
    } else {
      document.getElementById('mainContent').innerHTML = '<div>Quizzes view loading...</div>';
    }
  }

  renderBlog() {
    if (window.BlogView) {
      window.BlogView.render();
    } else {
      document.getElementById('mainContent').innerHTML = '<div>Blog view loading...</div>';
    }
  }

  renderAI() {
    if (window.AIView) {
      window.AIView.render();
    } else {
      document.getElementById('mainContent').innerHTML = '<div>AI Assistant view loading...</div>';
    }
  }

  renderTeacher() {
    if (window.TeacherView) {
      window.TeacherView.render();
    } else {
      document.getElementById('mainContent').innerHTML = '<div>Teacher view loading...</div>';
    }
  }

  renderModeration() {
    if (window.ModerationView) {
      window.ModerationView.render();
    } else {
      document.getElementById('mainContent').innerHTML = '<div>Moderation view loading...</div>';
    }
  }

  renderAdmin() {
    if (window.AdminView) {
      window.AdminView.render();
    } else {
      document.getElementById('mainContent').innerHTML = '<div>Admin view loading...</div>';
    }
  }
}

// Initialize router when DOM is ready
let router;
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    router = new Router();
    window.router = router;
  });
} else {
  router = new Router();
  window.router = router;
}
