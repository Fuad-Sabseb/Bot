// Materials View - Learning Materials & Resources

window.MaterialsView = {
  currentFilters: {
    search: '',
    category: '',
    course: ''
  },
  showMoreFilters: false,

  render() {
    const mainContent = document.getElementById('mainContent');
    
    mainContent.innerHTML = `
      <div class="view-container">
        <div class="view-header">
          <h2>Learning Materials & Resources</h2>
          <p class="view-subtitle">Browse lecture notes, slides, reference books, and tutorials</p>
        </div>

        <!-- Filter Bar -->
        <div class="filter-bar">
          <input 
            type="search" 
            id="materialsSearch" 
            class="filter-search" 
            placeholder="🔍 Search resources..."
            value="${this.currentFilters.search}"
          />

          <div class="filter-group">
            <label>Category:</label>
            <select id="materialsCategory" class="filter-select">
              <option value="">All Categories</option>
              <option value="LECTURE_SLIDES">Lecture Slides</option>
              <option value="LECTURE_NOTES">Lecture Notes</option>
              <option value="PDF_BOOKS">PDF Textbooks</option>
              <option value="PROGRAMMING_RESOURCES">Programming Tutorials</option>
              <option value="OTHER">Other Academic</option>
            </select>
          </div>

          <div class="filter-group">
            <label>Course:</label>
            <select id="materialsCourse" class="filter-select">
              <option value="">All Courses</option>
            </select>
          </div>

          <button id="toggleMoreFilters" class="btn btn-secondary btn-sm">
            ${this.showMoreFilters ? '▲' : '▼'} More Filters
          </button>

          <button id="refreshMaterials" class="btn btn-secondary btn-sm">
            🔄 Refresh
          </button>
        </div>

        <!-- Materials List -->
        <div id="materialsList" class="materials-grid">
          <div class="loading-state">Loading materials...</div>
        </div>
      </div>
    `;

    this.loadData();
    this.setupEventListeners();
  },

  async loadData() {
    try {
      let materials;
      
      if (window.DemoDataHelpers && window.DemoDataHelpers.isDemoMode()) {
        materials = window.DemoDataHelpers.getMaterials(this.currentFilters);
      } else {
        materials = await this.loadLiveMaterials();
      }

      this.renderMaterials(materials);
      this.loadCourses();
    } catch (error) {
      console.error('Error loading materials:', error);
      this.showError('Failed to load materials');
    }
  },

  async loadLiveMaterials() {
    // TODO: Implement live API call
    return [];
  },

  loadCourses() {
    const courseSelect = document.getElementById('materialsCourse');
    if (!courseSelect) return;

    let courses = [];
    if (window.DemoDataHelpers && window.DemoDataHelpers.isDemoMode()) {
      courses = window.DemoDataHelpers.getCourses();
    }

    courseSelect.innerHTML = '<option value="">All Courses</option>' +
      courses.map(c => `<option value="${c.code}">${c.code} - ${c.title}</option>`).join('');
  },

  renderMaterials(materials) {
    const container = document.getElementById('materialsList');
    
    if (materials.length === 0) {
      container.innerHTML = this.renderEmptyState();
      return;
    }

    container.innerHTML = materials.map(m => this.renderMaterialCard(m)).join('');
  },

  renderMaterialCard(material) {
    const icon = this.getCategoryIcon(material.category);
    const size = (material.fileSize / 1024 / 1024).toFixed(1);

    return `
      <div class="material-card">
        <div class="material-icon">${icon}</div>
        <div class="material-content">
          <h3 class="material-title">${material.title}</h3>
          <div class="material-course">${material.courseCode} - ${material.courseName}</div>
          <p class="material-description">${material.description}</p>
          
          <div class="material-meta">
            <span class="meta-item">
              <span class="meta-icon">📄</span>
              ${material.fileName}
            </span>
            <span class="meta-item">
              <span class="meta-icon">💾</span>
              ${size} MB
            </span>
            <span class="meta-item">
              <span class="meta-icon">📥</span>
              ${material.downloads} downloads
            </span>
          </div>

          <div class="material-footer">
            <span class="text-muted">By ${material.uploadedBy}</span>
            <button class="btn btn-primary btn-sm" onclick="MaterialsView.downloadMaterial('${material.id}')">
              📥 Download
            </button>
          </div>
        </div>
      </div>
    `;
  },

  getCategoryIcon(category) {
    const icons = {
      'LECTURE_SLIDES': '📊',
      'LECTURE_NOTES': '📝',
      'PDF_BOOKS': '📚',
      'PROGRAMMING_RESOURCES': '💻',
      'OTHER': '📄'
    };
    return icons[category] || '📄';
  },

  renderEmptyState() {
    return `
      <div class="empty-state">
        <div class="empty-state-icon">📚</div>
        <h3 class="empty-state-title">No materials found</h3>
        <p class="empty-state-message">
          Try adjusting your filters or be the first to upload study materials!
        </p>
        <button class="btn btn-primary" onclick="MaterialsView.openUploadModal()">
          📤 Upload Resource
        </button>
      </div>
    `;
  },

  setupEventListeners() {
    // Search
    const searchInput = document.getElementById('materialsSearch');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.currentFilters.search = e.target.value;
        this.loadData();
      });
    }

    // Category filter
    const categorySelect = document.getElementById('materialsCategory');
    if (categorySelect) {
      categorySelect.value = this.currentFilters.category;
      categorySelect.addEventListener('change', (e) => {
        this.currentFilters.category = e.target.value;
        this.loadData();
      });
    }

    // Course filter
    const courseSelect = document.getElementById('materialsCourse');
    if (courseSelect) {
      courseSelect.value = this.currentFilters.course;
      courseSelect.addEventListener('change', (e) => {
        this.currentFilters.course = e.target.value;
        this.loadData();
      });
    }

    // Refresh
    const refreshBtn = document.getElementById('refreshMaterials');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => this.loadData());
    }
  },

  downloadMaterial(materialId) {
    alert(`Downloading material ${materialId} - To be implemented`);
  },

  openUploadModal() {
    alert('Upload material modal - To be implemented');
  },

  showError(message) {
    document.getElementById('materialsList').innerHTML = `
      <div class="error-state">
        <div class="error-icon">⚠️</div>
        <h3>Error Loading Materials</h3>
        <p>${message}</p>
        <button class="btn btn-primary" onclick="MaterialsView.loadData()">Try Again</button>
      </div>
    `;
  }
};
