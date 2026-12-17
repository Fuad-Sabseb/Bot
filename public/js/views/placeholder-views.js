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
  render() {
    document.getElementById('mainContent').innerHTML = `
      <div class="view-container">
        <div class="view-header">
          <h2>Past Exams & Project Archive</h2>
          <p class="view-subtitle">Browse past exams, projects, and reference materials</p>
        </div>
        
        ${this.renderDemo()}
      </div>
    `;
  },

  renderDemo() {
    if (!window.DemoDataHelpers || !window.DemoDataHelpers.isDemoMode()) {
      return '<div class="empty-state"><div class="empty-state-icon">🏛️</div><h3>No archive items</h3></div>';
    }

    const items = window.DemoDataHelpers.getArchive();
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
  }
};

// Quizzes View
window.QuizzesView = {
  render() {
    document.getElementById('mainContent').innerHTML = `
      <div class="view-container">
        <div class="view-header">
          <h2>Quizzes & Practice</h2>
          <p class="view-subtitle">Test your knowledge with practice questions and quizzes</p>
        </div>
        
        ${this.renderDemo()}
      </div>
    `;
  },

  renderDemo() {
    if (!window.DemoDataHelpers || !window.DemoDataHelpers.isDemoMode()) {
      return '<div class="empty-state"><div class="empty-state-icon">🎯</div><h3>No quizzes available</h3></div>';
    }

    const quizzes = window.DemoDataHelpers.getQuizzes();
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
