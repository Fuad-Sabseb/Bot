// Demo/Sample Data Module
// Provides realistic sample data when backend is disconnected

const DEMO_DATA = {
  // Sample Courses
  courses: [
    {
      id: 'demo-course-1',
      code: 'CSE301',
      title: 'Software Engineering Principles',
      instructor: 'Dr. Sarah Ahmed',
      semester: 'Fall 2024',
      credits: 3
    },
    {
      id: 'demo-course-2',
      code: 'CSE302',
      title: 'Database Management Systems',
      instructor: 'Prof. Mohammed Hassan',
      semester: 'Fall 2024',
      credits: 3
    },
    {
      id: 'demo-course-3',
      code: 'CSE303',
      title: 'Web Technologies',
      instructor: 'Dr. Fatima Ali',
      semester: 'Fall 2024',
      credits: 3
    }
  ],

  // Sample Assignments
  assignments: [
    {
      id: 'demo-assign-1',
      courseCode: 'CSE301',
      courseName: 'Software Engineering Principles',
      title: 'UML Diagram Design Project',
      description: 'Create comprehensive UML diagrams for an e-commerce system including use case, class, and sequence diagrams.',
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days from now
      status: 'UPCOMING',
      type: 'INDIVIDUAL',
      maxMarks: 100,
      timeRemainingText: '5 days remaining',
      submission: null
    },
    {
      id: 'demo-assign-2',
      courseCode: 'CSE302',
      courseName: 'Database Management Systems',
      title: 'SQL Query Optimization Assignment',
      description: 'Analyze and optimize complex SQL queries for a university database system.',
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days from now
      status: 'UPCOMING',
      type: 'INDIVIDUAL',
      maxMarks: 50,
      timeRemainingText: '2 days remaining',
      submission: null
    },
    {
      id: 'demo-assign-3',
      courseCode: 'CSE303',
      courseName: 'Web Technologies',
      title: 'Responsive Website Development',
      description: 'Build a fully responsive portfolio website using HTML5, CSS3, and JavaScript.',
      dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days overdue
      status: 'OVERDUE',
      type: 'GROUP',
      maxMarks: 150,
      timeRemainingText: '2 days overdue',
      submission: null
    },
    {
      id: 'demo-assign-4',
      courseCode: 'CSE301',
      courseName: 'Software Engineering Principles',
      title: 'Software Testing Documentation',
      description: 'Prepare comprehensive test cases and test reports for a given software module.',
      dueDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'GRADED',
      type: 'INDIVIDUAL',
      maxMarks: 75,
      timeRemainingText: 'Completed',
      submission: {
        version: 2,
        submittedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
        fileName: 'testing_documentation_v2.pdf',
        grade: 68,
        feedback: 'Good work on test case coverage. Need more edge case scenarios.'
      }
    }
  ],

  // Sample Learning Materials
  materials: [
    {
      id: 'demo-mat-1',
      title: 'Software Development Life Cycle (SDLC) Complete Guide',
      description: 'Comprehensive lecture slides covering Waterfall, Agile, and DevOps methodologies.',
      category: 'LECTURE_SLIDES',
      courseCode: 'CSE301',
      courseName: 'Software Engineering Principles',
      fileName: 'SDLC_Complete_Guide.pdf',
      fileSize: 2458000, // bytes
      uploadedBy: 'Dr. Sarah Ahmed',
      uploadedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      downloads: 142,
      status: 'APPROVED'
    },
    {
      id: 'demo-mat-2',
      title: 'SQL Joins and Subqueries Tutorial',
      description: 'Detailed tutorial with examples on INNER, LEFT, RIGHT, and OUTER joins.',
      category: 'LECTURE_NOTES',
      courseCode: 'CSE302',
      courseName: 'Database Management Systems',
      fileName: 'SQL_Joins_Tutorial.pdf',
      fileSize: 1823000,
      uploadedBy: 'Prof. Mohammed Hassan',
      uploadedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
      downloads: 98,
      status: 'APPROVED'
    },
    {
      id: 'demo-mat-3',
      title: 'JavaScript ES6+ Modern Features',
      description: 'Programming tutorial covering arrow functions, promises, async/await, and modules.',
      category: 'PROGRAMMING_RESOURCES',
      courseCode: 'CSE303',
      courseName: 'Web Technologies',
      fileName: 'JS_ES6_Features.pdf',
      fileSize: 3120000,
      uploadedBy: 'Student Contributor',
      uploadedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      downloads: 76,
      status: 'APPROVED'
    }
  ],

  // Sample Past Exams
  archive: [
    {
      id: 'demo-arch-1',
      title: 'Software Engineering Midterm Exam 2023',
      description: 'Complete midterm exam with questions on SDLC, UML, and design patterns.',
      type: 'PAST_EXAM',
      assessmentType: 'MIDTERM',
      courseCode: 'CSE301',
      courseName: 'Software Engineering Principles',
      examYear: 2023,
      semester: 'Fall',
      fileName: 'CSE301_Midterm_Fall2023.pdf',
      fileSize: 1456000,
      isOfficial: true,
      uploadedBy: 'Course Instructor',
      uploadedAt: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000).toISOString(),
      downloads: 234,
      status: 'APPROVED'
    },
    {
      id: 'demo-arch-2',
      title: 'Database Final Exam with Solutions 2023',
      description: 'Final exam covering normalization, SQL, transactions, and indexing with answer key.',
      type: 'SOLUTION',
      assessmentType: 'FINAL',
      courseCode: 'CSE302',
      courseName: 'Database Management Systems',
      examYear: 2023,
      semester: 'Fall',
      fileName: 'CSE302_Final_Solutions_Fall2023.pdf',
      fileSize: 2890000,
      isOfficial: true,
      uploadedBy: 'Course Instructor',
      uploadedAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
      downloads: 312,
      status: 'APPROVED'
    }
  ],

  // Sample Quizzes
  quizzes: [
    {
      id: 'demo-quiz-1',
      title: 'Software Testing Fundamentals Quiz',
      description: 'Test your knowledge on unit testing, integration testing, and test-driven development.',
      courseCode: 'CSE301',
      courseName: 'Software Engineering Principles',
      questionCount: 15,
      duration: 30, // minutes
      maxScore: 100,
      difficulty: 'MEDIUM',
      attempts: [],
      status: 'ACTIVE',
      createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 'demo-quiz-2',
      title: 'SQL Basics Practice',
      description: 'Practice basic SELECT, INSERT, UPDATE, and DELETE operations.',
      courseCode: 'CSE302',
      courseName: 'Database Management Systems',
      questionCount: 20,
      duration: 25,
      maxScore: 100,
      difficulty: 'EASY',
      attempts: [
        {
          attemptNumber: 1,
          score: 85,
          completedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
        }
      ],
      status: 'ACTIVE',
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
    }
  ],

  // Sample Blog Posts
  blogPosts: [
    {
      id: 'demo-blog-1',
      title: 'Getting Started with Git and GitHub',
      excerpt: 'A comprehensive guide for beginners to understand version control and collaborative development.',
      content: 'Git is a distributed version control system that helps developers track changes...',
      coverImage: null, // Will use CSS gradient fallback
      author: {
        fullName: 'Ahmed Khalil',
        email: 'ahmed.k@example.com'
      },
      category: 'Programming',
      tags: ['git', 'github', 'version-control', 'tutorial'],
      viewCount: 342,
      likeCount: 28,
      bookmarkCount: 15,
      publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'PUBLISHED'
    },
    {
      id: 'demo-blog-2',
      title: 'Top 10 Project Ideas for Software Engineering Students',
      excerpt: 'Innovative project ideas that will boost your portfolio and help you land your dream job.',
      content: 'Building a strong portfolio is crucial for software engineering students...',
      coverImage: null,
      author: {
        fullName: 'Fatima Hassan',
        email: 'fatima.h@example.com'
      },
      category: 'Project Ideas',
      tags: ['projects', 'portfolio', 'career'],
      viewCount: 567,
      likeCount: 45,
      bookmarkCount: 32,
      publishedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'PUBLISHED'
    }
  ],

  // Sample User (Demo Mode)
  user: {
    id: 'demo-user-1',
    fullName: 'Demo Student',
    email: 'demo@example.com',
    studentId: 'DEMO2024',
    globalRoles: ['USER'],
    enrolledCourses: ['demo-course-1', 'demo-course-2', 'demo-course-3']
  },

  // Dashboard Summary
  dashboardSummary: {
    total: 4,
    upcoming: 2,
    submitted: 0,
    overdue: 1,
    graded: 1
  }
};

// Helper Functions
const DemoDataHelpers = {
  // Get all demo assignments
  getAssignments: () => DEMO_DATA.assignments,

  // Get dashboard summary
  getDashboardSummary: () => DEMO_DATA.dashboardSummary,

  // Get assignments by status
  getAssignmentsByStatus: (status) => {
    if (status === 'ALL') return DEMO_DATA.assignments;
    return DEMO_DATA.assignments.filter(a => a.status === status);
  },

  // Get materials
  getMaterials: (filters = {}) => {
    let materials = [...DEMO_DATA.materials];
    
    if (filters.category && filters.category !== '') {
      materials = materials.filter(m => m.category === filters.category);
    }
    
    if (filters.courseId && filters.courseId !== '') {
      materials = materials.filter(m => m.courseCode === filters.courseId);
    }
    
    return materials;
  },

  // Get archive items
  getArchive: (filters = {}) => {
    let archive = [...DEMO_DATA.archive];
    
    if (filters.type && filters.type !== '') {
      archive = archive.filter(a => a.type === filters.type);
    }
    
    if (filters.assessmentType && filters.assessmentType !== '') {
      archive = archive.filter(a => a.assessmentType === filters.assessmentType);
    }
    
    return archive;
  },

  // Get quizzes
  getQuizzes: () => DEMO_DATA.quizzes,

  // Get blog posts
  getBlogPosts: (filters = {}) => {
    let posts = [...DEMO_DATA.blogPosts];
    
    if (filters.category && filters.category !== '') {
      posts = posts.filter(p => p.category === filters.category);
    }
    
    return posts;
  },

  // Get courses
  getCourses: () => DEMO_DATA.courses,

  // Get current demo user
  getCurrentUser: () => DEMO_DATA.user,

  // Check if demo mode is active
  isDemoMode: () => {
    const apiBase = localStorage.getItem('CAMPUS_API_BASE');
    return !apiBase || apiBase === '' || apiBase === 'null';
  }
};

// Export for use in app
if (typeof window !== 'undefined') {
  window.DEMO_DATA = DEMO_DATA;
  window.DemoDataHelpers = DemoDataHelpers;
}
