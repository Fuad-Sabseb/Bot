// Dashboard View - Student Assignment Dashboard
// Shows stats, upcoming deadlines, and assignment list

window.DashboardView = {
  currentFilters: {
    search: '',
    status: 'ALL',
    type: 'ALL',
    course: 'ALL'
  },
  showMoreFilters: false,

  render() {
    const mainContent = document.getElementById('mainContent');
    
    mainContent.innerHTML = `
      <div class="view-container">
        <!-- Stats Cards -->
        <div class="stats-grid">
          <div class="stat-card stat-primary">
            <div class="stat-number" id="metricTotal">0</div>
            <div class="stat-label">Total Assignments</div>
          </div>
          <div class="stat-card stat-info">
            <div class="stat-number" id="metricUpcoming">0</div>
            <div class="stat-label">Upcoming Due</div>
          </div>
          <div class="stat-card stat-success">
            <div class="stat-number" id="metricSubmitted">0</div>
            <div class="stat-label">Submitted</div>
          </div>
          <div class="stat-card stat-danger">
            <div class="stat-number" id="metricOverdue">0</div>
            <div class="stat-label">Overdue</div>
          </div>
          <div class="stat-card stat-purple">
            <div class="stat-number" id="metricGraded">0</div>
            <div class="stat-label">Graded</div>
          </div>
        </div>

        <!-- Filter Bar -->
        <div class="filter-bar">
          <!-- Always Visible: Search + 2 Primary Filters -->
          <input 
            type="search" 
            id="dashboardSearch" 
            class="filter-search" 
            placeholder="🔍 Search assignments..."
            value="${this.currentFilters.search}"
          />

          <div class="filter-group">
            <label>Status:</label>
            <select id="statusFilter" class="filter-select">
              <option value="ALL">All Statuses</option>
              <option value="UPCOMING">Upcoming / Due Soon</option>
              <option value="SUBMITTED">Submitted</option>
              <option value="OVERDUE">Overdue</option>
              <option value="GRADED">Graded</option>
            </select>
          </div>

          <div class="filter-group">
            <label>Type:</label>
            <select id="typeFilter" class="filter-select">
              <option value="ALL">All Types</option>
              <option value="INDIVIDUAL">Individual</option>
              <option value="GROUP">Group</option>
            </select>
          </div>

          <!-- Toggle More Filters -->
          <button id="toggleMoreFilters" class="btn btn-secondary btn-sm">
            ${this.showMoreFilters ? '▲' : '▼'} More Filters
          </button>

          <!-- Reset Filters (only when filters active) -->
          ${this.hasActiveFilters() ? `
            <button id="resetFilters" class="btn btn-secondary btn-sm reset-filters-btn">
              ✕ Reset Filters
            </button>
          ` : ''}
        </div>

        <!-- Collapsible Secondary Filters -->
        <div id="secondaryFilters" class="secondary-filters" style="display: ${this.showMoreFilters ? 'flex' : 'none'}">
          <div class="filter-group">
            <label>Course:</label>
            <select id="courseFilter" class="filter-select">
              <option value="ALL">All Courses</option>
            </select>
          </div>
        </div>

        <!-- Assignments List -->
        <div id="assignmentsList" class="assignments-list">
          <div class="loading-state">Loading assignments...</div>
        </div>
      </div>
    `;

    // Load data
    this.loadData();

    // Set up event listeners
    this.setupEventListeners();
  },

  async loadData() {
    try {
      let data;
      
      // Check if demo mode
      if (window.DemoDataHelpers && window.DemoDataHelpers.isDemoMode()) {
        data = this.loadDemoData();
      } else {
        data = await this.loadLiveData();
      }

      this.updateStats(data.summary);
      this.renderAssignments(data.assignments);
      
      // Load courses into filter dropdown
      if (data.courses) {
        this.loadCoursesFilter(data.courses);
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      this.showError('Failed to load assignments. Please try again.');
    }
  },

  loadDemoData() {
    const summary = window.DemoDataHelpers.getDashboardSummary();
    const assignments = window.DemoDataHelpers.getAssignments();
    
    return {
      summary,
      assignments: this.filterAssignments(assignments),
      courses: window.DemoDataHelpers.getCourses()
    };
  },

  async loadLiveData() {
    const token = localStorage.getItem('campus_access_token');
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    
    const res = await fetch('/api/v1/assignments/dashboard/student', { headers });
    const result = await res.json();
    
    if (!result.success) {
      throw new Error(result.error || 'Failed to load data');
    }

    const { summary, categories } = result.data;
    const all = [
      ...categories.upcoming,
      ...categories.submitted,
      ...categories.overdue,
      ...categories.graded
    ];

    return {
      summary,
      assignments: this.filterAssignments(all)
    };
  },

  filterAssignments(assignments) {
    let filtered = [...assignments];

    // Filter by search query
    if (this.currentFilters.search.trim()) {
      const query = this.currentFilters.search.toLowerCase();
      filtered = filtered.filter(a => 
        a.title.toLowerCase().includes(query) ||
        a.description.toLowerCase().includes(query) ||
        a.courseCode.toLowerCase().includes(query) ||
        a.courseName.toLowerCase().includes(query)
      );
    }

    // Filter by status
    if (this.currentFilters.status !== 'ALL') {
      filtered = filtered.filter(a => a.status === this.currentFilters.status);
    }

    // Filter by type
    if (this.currentFilters.type !== 'ALL') {
      filtered = filtered.filter(a => a.type === this.currentFilters.type);
    }

    // Filter by course
    if (this.currentFilters.course !== 'ALL') {
      filtered = filtered.filter(a => a.courseCode === this.currentFilters.course);
    }

    return filtered;
  },

  hasActiveFilters() {
    return this.currentFilters.search.trim() !== '' ||
           this.currentFilters.status !== 'ALL' ||
           this.currentFilters.type !== 'ALL' ||
           this.currentFilters.course !== 'ALL';
  },

  updateStats(summary) {
    document.getElementById('metricTotal').textContent = summary.total || 0;
    document.getElementById('metricUpcoming').textContent = summary.upcoming || 0;
    document.getElementById('metricSubmitted').textContent = summary.submitted || 0;
    document.getElementById('metricOverdue').textContent = summary.overdue || 0;
    document.getElementById('metricGraded').textContent = summary.graded || 0;
  },

  loadCoursesFilter(courses) {
    const courseSelect = document.getElementById('courseFilter');
    if (!courseSelect) return;

    courseSelect.innerHTML = '<option value="ALL">All Courses</option>' +
      courses.map(c => `<option value="${c.code}">${c.code} - ${c.title}</option>`).join('');
    courseSelect.value = this.currentFilters.course;
  },

  renderAssignments(assignments) {
    const container = document.getElementById('assignmentsList');
    
    if (assignments.length === 0) {
      container.innerHTML = this.renderEmptyState();
      return;
    }

    container.innerHTML = assignments.map(a => this.renderAssignmentCard(a)).join('');
  },

  renderAssignmentCard(assignment) {
    const badgeClass = this.getBadgeClass(assignment.status);
    const isGroup = assignment.type === 'GROUP';
    
    return `
      <div class="assignment-card">
        <div class="card-header">
          <div class="card-header-left">
            <div class="course-tag">${assignment.courseCode} — ${assignment.courseName}</div>
            <h3 class="card-title">${assignment.title}</h3>
          </div>
          <div class="card-badges">
            ${isGroup ? '<span class="badge badge-group">👥 Group</span>' : ''}
            <span class="badge ${badgeClass}">${this.formatStatus(assignment.status)}</span>
          </div>
        </div>

        <p class="card-description">${assignment.description}</p>

        <div class="card-meta">
          <div class="meta-item">
            <span class="meta-icon">⏰</span>
            <span>${assignment.timeRemainingText}</span>
          </div>
          <div class="meta-item">
            <span class="meta-icon">📅</span>
            <span>Due: ${new Date(assignment.dueDate).toLocaleDateString()}</span>
          </div>
          ${assignment.maxMarks ? `
            <div class="meta-item">
              <span class="meta-icon">🎯</span>
              <span>${assignment.maxMarks} points</span>
            </div>
          ` : ''}
        </div>

        ${assignment.submission ? this.renderSubmissionInfo(assignment) : ''}

        <div class="card-footer">
          <div class="card-footer-left">
            ${assignment.submission 
              ? `<span class="text-muted">Submitted v${assignment.submission.version} on ${new Date(assignment.submission.submittedAt).toLocaleDateString()}</span>`
              : '<span class="text-muted">Not submitted yet</span>'
            }
          </div>
          <button class="btn btn-primary btn-sm" onclick="DashboardView.openSubmissionModal('${assignment.id}')">
            ${assignment.submission ? 'View / Resubmit' : 'Submit Work'}
          </button>
        </div>
      </div>
    `;
  },

  renderSubmissionInfo(assignment) {
    const submission = assignment.submission;
    if (!submission) return '';

    let html = '';
    
    if (submission.grade !== null && submission.grade !== undefined) {
      html += `
        <div class="submission-grade">
          <span class="grade-label">Score:</span>
          <span class="grade-value">${submission.grade} / ${assignment.maxMarks}</span>
        </div>
      `;
    }

    if (submission.feedback) {
      html += `
        <div class="submission-feedback">
          <strong>Feedback:</strong> ${submission.feedback}
        </div>
      `;
    }

    return html;
  },

  getBadgeClass(status) {
    const map = {
      'UPCOMING': 'badge-upcoming',
      'SUBMITTED': 'badge-submitted',
      'OVERDUE': 'badge-overdue',
      'GRADED': 'badge-graded',
      'LATE_SUBMITTED': 'badge-late'
    };
    return map[status] || 'badge-upcoming';
  },

  formatStatus(status) {
    return status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  },

  renderEmptyState() {
    const hasFilters = this.hasActiveFilters();

    return `
      <div class="empty-state">
        <div class="empty-state-icon">📋</div>
        <h3 class="empty-state-title">${hasFilters ? 'No items match your current filters.' : 'No assignments found'}</h3>
        <p class="empty-state-message">
          ${hasFilters 
            ? 'Try adjusting your search or filters to see more results.' 
            : 'You have no assignments at the moment.'}
        </p>
        ${hasFilters ? `
          <button class="btn btn-primary" onclick="DashboardView.resetFilters()">
            Reset Filters
          </button>
        ` : ''}
      </div>
    `;
  },

  setupEventListeners() {
    // Search input
    const searchInput = document.getElementById('dashboardSearch');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.currentFilters.search = e.target.value;
        this.loadData();
      });
    }

    // Status filter
    const statusFilter = document.getElementById('statusFilter');
    if (statusFilter) {
      statusFilter.value = this.currentFilters.status;
      statusFilter.addEventListener('change', (e) => {
        this.currentFilters.status = e.target.value;
        this.loadData();
      });
    }

    // Type filter
    const typeFilter = document.getElementById('typeFilter');
    if (typeFilter) {
      typeFilter.value = this.currentFilters.type;
      typeFilter.addEventListener('change', (e) => {
        this.currentFilters.type = e.target.value;
        this.loadData();
      });
    }

    // Course filter
    const courseFilter = document.getElementById('courseFilter');
    if (courseFilter) {
      courseFilter.value = this.currentFilters.course;
      courseFilter.addEventListener('change', (e) => {
        this.currentFilters.course = e.target.value;
        this.loadData();
      });
    }

    // Toggle More Filters
    const toggleBtn = document.getElementById('toggleMoreFilters');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        this.showMoreFilters = !this.showMoreFilters;
        const secondaryFilters = document.getElementById('secondaryFilters');
        if (secondaryFilters) {
          secondaryFilters.style.display = this.showMoreFilters ? 'flex' : 'none';
        }
        toggleBtn.innerHTML = `${this.showMoreFilters ? '▲' : '▼'} More Filters`;
      });
    }

    // Reset Filters
    const resetBtn = document.getElementById('resetFilters');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => this.resetFilters());
    }
  },

  resetFilters() {
    this.currentFilters = { 
      search: '', 
      status: 'ALL', 
      type: 'ALL',
      course: 'ALL'
    };
    
    const searchInput = document.getElementById('dashboardSearch');
    if (searchInput) searchInput.value = '';
    
    const statusFilter = document.getElementById('statusFilter');
    if (statusFilter) statusFilter.value = 'ALL';
    
    const typeFilter = document.getElementById('typeFilter');
    if (typeFilter) typeFilter.value = 'ALL';
    
    const courseFilter = document.getElementById('courseFilter');
    if (courseFilter) courseFilter.value = 'ALL';
    
    this.loadData();
  },

  openSubmissionModal(assignmentId) {
    alert(`Submission modal for assignment ${assignmentId} - To be implemented`);
    // TODO: Implement submission modal
  },

  showError(message) {
    const container = document.getElementById('assignmentsList');
    container.innerHTML = `
      <div class="error-state">
        <div class="error-icon">⚠️</div>
        <h3>Error Loading Assignments</h3>
        <p>${message}</p>
        <button class="btn btn-primary" onclick="DashboardView.loadData()">
          Try Again
        </button>
      </div>
    `;
  }
};
