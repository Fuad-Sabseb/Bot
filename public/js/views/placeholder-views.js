// Placeholder views for sections not yet fully implemented
// These provide basic structure and will be enhanced later

// Groups View
window.GroupsView = {
  render() {
    document.getElementById('mainContent').innerHTML = `
      <div class="view-container">
        <div class="view-header">
          <h2>Assignments & Groups</h2>
          <p class="view-subtitle">Form or join teams for group assignments</p>
        </div>
        <div class="coming-soon">
          <div class="coming-soon-icon">👥</div>
          <h3>Group Collaboration Coming Soon</h3>
          <p>Team management and group assignment features are being developed.</p>
          <button class="btn btn-primary" onclick="router.navigateTo('dashboard')">
            Back to Dashboard
          </button>
        </div>
      </div>
    `;
  }
};

// Archive View
window.ArchiveView = {
  currentFilters: {
    search: '',
    course: '',
    type: '',
    semester: ''
  },
  showMoreFilters: false,

  render() {
    document.getElementById('mainContent').innerHTML = `
      <div class="view-container">
        <div class="view-header">
          <h2>Past Exams & Project Archive</h2>
          <p class="view-subtitle">Browse past exams, projects, and reference materials</p>
        </div>
        
        <!-- Filter Bar -->
        <div class="filter-bar">
          <!-- Always Visible: Search + 2 Primary Filters -->
          <input 
            type="search" 
            id="archiveSearch" 
            class="filter-search" 
            placeholder="🔍 Search archive..."
            value="${this.currentFilters.search}"
          />

          <div class="filter-group">
            <label>Course:</label>
            <select id="archiveCourse" class="filter-select">
              <option value="">All Courses</option>
            </select>
          </div>

          <div class="filter-group">
            <label>Type:</label>
            <select id="archiveType" class="filter-select">
              <option value="">All Types</option>
              <option value="exam">Exam</option>
              <option value="project">Project</option>
              <option value="quiz">Quiz</option>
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
            <label>Semester:</label>
            <select id="archiveSemester" class="filter-select">
              <option value="">All Semesters</option>
              <option value="Fall">Fall</option>
              <option value="Spring">Spring</option>
            </select>
          </div>
        </div>
        
        <div id="archiveList">
          ${this.renderContent()}
        </div>
      </div>
    `;
    
    this.setupEventListeners();
  },

  renderContent() {
    if (!window.DemoDataHelpers || !window.DemoDataHelpers.isDemoMode()) {
      return '<div class="empty-state"><div class="empty-state-icon">🏛️</div><h3>No archive items</h3></div>';
    }

    const items = this.filterItems(window.DemoDataHelpers.getArchive());
    
    if (items.length === 0) {
      return this.renderEmptyState();
    }

    return `
      <div class="materials-grid">
        ${items.map(item => `
          <div class="material-card">
            <div class="material-icon">📝</div>
            <div class="material-content">
              <h3 class="material-title">${item.title}</h3>
              <div class="material-course">${item.courseCode} - ${item.courseName}</div>
              <p class="material-description">${item.description}</p>
              
              <div class="material-meta">
                <span class="meta-item">
                  <span class="meta-icon">📅</span>
                  ${item.semester} ${item.examYear}
                </span>
                <span class="meta-item">
                  <span class="meta-icon">📥</span>
                  ${item.downloads} downloads
                </span>
                ${item.isOfficial ? '<span class="badge badge-success">⭐ Official</span>' : ''}
              </div>

              <div class="material-footer">
                <span class="text-muted">By ${item.uploadedBy}</span>
                <button class="btn btn-primary btn-sm">📥 Download</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  },

  filterItems(items) {
    let filtered = [...items];

    if (this.currentFilters.search.trim()) {
      const query = this.currentFilters.search.toLowerCase();
      filtered = filtered.filter(item =>
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.courseCode.toLowerCase().includes(query) ||
        item.courseName.toLowerCase().includes(query)
      );
    }

    if (this.currentFilters.course) {
      filtered = filtered.filter(item => item.courseCode === this.currentFilters.course);
    }

    if (this.currentFilters.type) {
      filtered = filtered.filter(item => item.type === this.currentFilters.type);
    }

    if (this.currentFilters.semester) {
      filtered = filtered.filter(item => item.semester === this.currentFilters.semester);
    }

    return filtered;
  },

  hasActiveFilters() {
    return this.currentFilters.search.trim() !== '' ||
           this.currentFilters.course !== '' ||
           this.currentFilters.type !== '' ||
           this.currentFilters.semester !== '';
  },

  renderEmptyState() {
    const hasFilters = this.hasActiveFilters();

    return `
      <div class="empty-state">
        <div class="empty-state-icon">🏛️</div>
        <h3 class="empty-state-title">${hasFilters ? 'No items match your current filters.' : 'No archive items'}</h3>
        <p class="empty-state-message">
          ${hasFilters 
            ? 'Try adjusting your search or filters to see more results.' 
            : 'Archive materials will appear here.'}
        </p>
        ${hasFilters ? `
          <button class="btn btn-primary" onclick="ArchiveView.resetFilters()">
            Reset Filters
          </button>
        ` : ''}
      </div>
    `;
  },

  setupEventListeners() {
    const searchInput = document.getElementById('archiveSearch');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.currentFilters.search = e.target.value;
        this.render();
      });
    }

    const courseSelect = document.getElementById('archiveCourse');
    if (courseSelect) {
      // Load courses
      if (window.DemoDataHelpers && window.DemoDataHelpers.isDemoMode()) {
        const courses = window.DemoDataHelpers.getCourses();
        courseSelect.innerHTML = '<option value="">All Courses</option>' +
          courses.map(c => `<option value="${c.code}">${c.code} - ${c.title}</option>`).join('');
      }
      courseSelect.value = this.currentFilters.course;
      courseSelect.addEventListener('change', (e) => {
        this.currentFilters.course = e.target.value;
        this.render();
      });
    }

    const typeSelect = document.getElementById('archiveType');
    if (typeSelect) {
      typeSelect.value = this.currentFilters.type;
      typeSelect.addEventListener('change', (e) => {
        this.currentFilters.type = e.target.value;
        this.render();
      });
    }

    const semesterSelect = document.getElementById('archiveSemester');
    if (semesterSelect) {
      semesterSelect.value = this.currentFilters.semester;
      semesterSelect.addEventListener('change', (e) => {
        this.currentFilters.semester = e.target.value;
        this.render();
      });
    }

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

    const resetBtn = document.getElementById('resetFilters');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => this.resetFilters());
    }
  },

  resetFilters() {
    this.currentFilters = {
      search: '',
      course: '',
      type: '',
      semester: ''
    };
    this.render();
  }
};

// Quizzes View
window.QuizzesView = {
  currentFilters: {
    search: '',
    course: '',
    difficulty: '',
    status: ''
  },
  showMoreFilters: false,

  render() {
    document.getElementById('mainContent').innerHTML = `
      <div class="view-container">
        <div class="view-header">
          <h2>Quizzes & Practice</h2>
          <p class="view-subtitle">Test your knowledge with practice questions and quizzes</p>
        </div>
        
        <!-- Filter Bar -->
        <div class="filter-bar">
          <!-- Always Visible: Search + 2 Primary Filters -->
          <input 
            type="search" 
            id="quizzesSearch" 
            class="filter-search" 
            placeholder="🔍 Search quizzes..."
            value="${this.currentFilters.search}"
          />

          <div class="filter-group">
            <label>Course:</label>
            <select id="quizzesCourse" class="filter-select">
              <option value="">All Courses</option>
            </select>
          </div>

          <div class="filter-group">
            <label>Difficulty:</label>
            <select id="quizzesDifficulty" class="filter-select">
              <option value="">All Levels</option>
              <option value="EASY">Easy</option>
              <option value="MEDIUM">Medium</option>
              <option value="HARD">Hard</option>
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
            <label>Status:</label>
            <select id="quizzesStatus" class="filter-select">
              <option value="">All</option>
              <option value="not_attempted">Not Attempted</option>
              <option value="attempted">Attempted</option>
            </select>
          </div>
        </div>
        
        <div id="quizzesList">
          ${this.renderContent()}
        </div>
      </div>
    `;
    
    this.setupEventListeners();
  },

  renderContent() {
    if (!window.DemoDataHelpers || !window.DemoDataHelpers.isDemoMode()) {
      return '<div class="empty-state"><div class="empty-state-icon">🎯</div><h3>No quizzes available</h3></div>';
    }

    const quizzes = this.filterQuizzes(window.DemoDataHelpers.getQuizzes());
    
    if (quizzes.length === 0) {
      return this.renderEmptyState();
    }

    return `
      <div class="quizzes-grid">
        ${quizzes.map(quiz => `
          <div class="quiz-card">
            <div class="quiz-header">
              <h3 class="quiz-title">${quiz.title}</h3>
              <span class="badge badge-${quiz.difficulty === 'EASY' ? 'success' : quiz.difficulty === 'MEDIUM' ? 'upcoming' : 'danger'}">
                ${quiz.difficulty}
              </span>
            </div>
            
            <div class="quiz-course">${quiz.courseCode} - ${quiz.courseName}</div>
            <p class="quiz-description">${quiz.description}</p>
            
            <div class="quiz-meta">
              <div class="meta-item">
                <span class="meta-icon">❓</span>
                ${quiz.questionCount} questions
              </div>
              <div class="meta-item">
                <span class="meta-icon">⏱️</span>
                ${quiz.duration} minutes
              </div>
              <div class="meta-item">
                <span class="meta-icon">🎯</span>
                ${quiz.maxScore} points
              </div>
            </div>

            ${quiz.attempts && quiz.attempts.length > 0 ? `
              <div class="quiz-attempts">
                <span class="text-muted">Best Score: ${Math.max(...quiz.attempts.map(a => a.score))}%</span>
              </div>
            ` : ''}

            <button class="btn btn-primary btn-block">
              ${quiz.attempts && quiz.attempts.length > 0 ? 'Retake Quiz' : 'Start Quiz'}
            </button>
          </div>
        `).join('')}
      </div>
    `;
  },

  filterQuizzes(quizzes) {
    let filtered = [...quizzes];

    if (this.currentFilters.search.trim()) {
      const query = this.currentFilters.search.toLowerCase();
      filtered = filtered.filter(quiz =>
        quiz.title.toLowerCase().includes(query) ||
        quiz.description.toLowerCase().includes(query) ||
        quiz.courseCode.toLowerCase().includes(query) ||
        quiz.courseName.toLowerCase().includes(query)
      );
    }

    if (this.currentFilters.course) {
      filtered = filtered.filter(quiz => quiz.courseCode === this.currentFilters.course);
    }

    if (this.currentFilters.difficulty) {
      filtered = filtered.filter(quiz => quiz.difficulty === this.currentFilters.difficulty);
    }

    if (this.currentFilters.status) {
      if (this.currentFilters.status === 'not_attempted') {
        filtered = filtered.filter(quiz => !quiz.attempts || quiz.attempts.length === 0);
      } else if (this.currentFilters.status === 'attempted') {
        filtered = filtered.filter(quiz => quiz.attempts && quiz.attempts.length > 0);
      }
    }

    return filtered;
  },

  hasActiveFilters() {
    return this.currentFilters.search.trim() !== '' ||
           this.currentFilters.course !== '' ||
           this.currentFilters.difficulty !== '' ||
           this.currentFilters.status !== '';
  },

  renderEmptyState() {
    const hasFilters = this.hasActiveFilters();

    return `
      <div class="empty-state">
        <div class="empty-state-icon">🎯</div>
        <h3 class="empty-state-title">${hasFilters ? 'No items match your current filters.' : 'No quizzes available'}</h3>
        <p class="empty-state-message">
          ${hasFilters 
            ? 'Try adjusting your search or filters to see more results.' 
            : 'Quizzes will appear here when available.'}
        </p>
        ${hasFilters ? `
          <button class="btn btn-primary" onclick="QuizzesView.resetFilters()">
            Reset Filters
          </button>
        ` : ''}
      </div>
    `;
  },

  setupEventListeners() {
    const searchInput = document.getElementById('quizzesSearch');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.currentFilters.search = e.target.value;
        this.render();
      });
    }

    const courseSelect = document.getElementById('quizzesCourse');
    if (courseSelect) {
      // Load courses
      if (window.DemoDataHelpers && window.DemoDataHelpers.isDemoMode()) {
        const courses = window.DemoDataHelpers.getCourses();
        courseSelect.innerHTML = '<option value="">All Courses</option>' +
          courses.map(c => `<option value="${c.code}">${c.code} - ${c.title}</option>`).join('');
      }
      courseSelect.value = this.currentFilters.course;
      courseSelect.addEventListener('change', (e) => {
        this.currentFilters.course = e.target.value;
        this.render();
      });
    }

    const difficultySelect = document.getElementById('quizzesDifficulty');
    if (difficultySelect) {
      difficultySelect.value = this.currentFilters.difficulty;
      difficultySelect.addEventListener('change', (e) => {
        this.currentFilters.difficulty = e.target.value;
        this.render();
      });
    }

    const statusSelect = document.getElementById('quizzesStatus');
    if (statusSelect) {
      statusSelect.value = this.currentFilters.status;
      statusSelect.addEventListener('change', (e) => {
        this.currentFilters.status = e.target.value;
        this.render();
      });
    }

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

    const resetBtn = document.getElementById('resetFilters');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => this.resetFilters());
    }
  },

  resetFilters() {
    this.currentFilters = {
      search: '',
      course: '',
      difficulty: '',
      status: ''
    };
    this.render();
  }
};

// Blog View
window.BlogView = {
  render() {
    document.getElementById('mainContent').innerHTML = `
      <div class="view-container">
        <div class="view-header">
          <h2>Community Blog</h2>
          <p class="view-subtitle">Share knowledge and learn from your peers</p>
        </div>
        
        ${this.renderDemo()}
      </div>
    `;
  },

  renderDemo() {
    if (!window.DemoDataHelpers || !window.DemoDataHelpers.isDemoMode()) {
      return '<div class="empty-state"><div class="empty-state-icon">✍️</div><h3>No blog posts</h3></div>';
    }

    const posts = window.DemoDataHelpers.getBlogPosts();
    return `
      <div class="blog-grid">
        ${posts.map(post => `
          <div class="blog-card">
            <div class="blog-cover-fallback">${this.getCategoryIcon(post.category)}</div>
            <div class="blog-content">
              <div class="blog-meta">
                <span class="badge badge-upcoming">${post.category}</span>
                <span class="text-muted">${new Date(post.publishedAt).toLocaleDateString()}</span>
              </div>
              
              <h3 class="blog-title">${post.title}</h3>
              <p class="blog-excerpt">${post.excerpt}</p>
              
              <div class="blog-stats">
                <span class="meta-item">👁️ ${post.viewCount}</span>
                <span class="meta-item">❤️ ${post.likeCount}</span>
                <span class="meta-item">🔖 ${post.bookmarkCount}</span>
              </div>
              
              <div class="blog-footer">
                <span class="text-muted">By ${post.author.fullName}</span>
                <button class="btn btn-secondary btn-sm">Read More →</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  },

  getCategoryIcon(category) {
    const icons = {
      'Programming': '💻',
      'Project Ideas': '💡',
      'Technology': '🚀',
      'Career': '💼'
    };
    return icons[category] || '📝';
  }
};

// AI View
window.AIView = {
  render() {
    document.getElementById('mainContent').innerHTML = `
      <div class="view-container">
        <div class="view-header">
          <h2>AI Assistant</h2>
          <p class="view-subtitle">Get help with academic questions, code, and study planning</p>
        </div>
        <div class="coming-soon">
          <div class="coming-soon-icon">🤖</div>
          <h3>AI Assistant Coming Soon</h3>
          <p>Chat with an AI tutor for homework help, code debugging, and study guidance.</p>
          <button class="btn btn-primary" onclick="router.navigateTo('dashboard')">
            Back to Dashboard
          </button>
        </div>
      </div>
    `;
  }
};

// Teacher View
window.TeacherView = {
  render() {
    document.getElementById('mainContent').innerHTML = `
      <div class="view-container">
        <div class="view-header">
          <h2>Instructor Console</h2>
          <p class="view-subtitle">Manage courses, assignments, and grade submissions</p>
        </div>
        <div class="coming-soon">
          <div class="coming-soon-icon">🎓</div>
          <h3>Instructor Tools Coming Soon</h3>
          <p>Course management and grading features for instructors.</p>
          <button class="btn btn-primary" onclick="router.navigateTo('dashboard')">
            Back to Dashboard
          </button>
        </div>
      </div>
    `;
  }
};

// Moderation View
window.ModerationView = {
  render() {
    document.getElementById('mainContent').innerHTML = `
      <div class="view-container">
        <div class="view-header">
          <h2>Moderation Queue</h2>
          <p class="view-subtitle">Review and approve user-submitted content</p>
        </div>
        <div class="coming-soon">
          <div class="coming-soon-icon">🛡️</div>
          <h3>Moderation Tools Coming Soon</h3>
          <p>Content moderation and safety tools for moderators.</p>
          <button class="btn btn-primary" onclick="router.navigateTo('dashboard')">
            Back to Dashboard
          </button>
        </div>
      </div>
    `;
  }
};

// Admin View
window.AdminView = {
  render() {
    document.getElementById('mainContent').innerHTML = `
      <div class="view-container">
        <div class="view-header">
          <h2>Admin Analytics</h2>
          <p class="view-subtitle">System health, usage metrics, and institutional analytics</p>
        </div>
        <div class="coming-soon">
          <div class="coming-soon-icon">🧑‍💼</div>
          <h3>Admin Dashboard Coming Soon</h3>
          <p>Comprehensive analytics and system management for administrators.</p>
          <button class="btn btn-primary" onclick="router.navigateTo('dashboard')">
            Back to Dashboard
          </button>
        </div>
      </div>
    `;
  }
};
