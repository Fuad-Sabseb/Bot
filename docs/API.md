# API Documentation

## Base URL
```
Production: https://api.ju-software-eng.edu
Development: http://localhost:3000
```

## Authentication

All authenticated endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

---

## Endpoints

### Authentication

#### POST /api/v1/auth/login
Login with email and password.

**Request Body:**
```json
{
  "email": "student@ju.edu.jo",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "user_123",
      "name": "Ahmad Hassan",
      "email": "student@ju.edu.jo",
      "role": "STUDENT"
    }
  }
}
```

---

### Dashboard

#### GET /api/v1/assignments/dashboard/student
Get student dashboard with assignments grouped by status.

**Headers:**
- Authorization: Bearer <token>

**Response:**
```json
{
  "success": true,
  "data": {
    "summary": {
      "total": 12,
      "upcoming": 3,
      "submitted": 7,
      "overdue": 1,
      "graded": 5
    },
    "categories": {
      "upcoming": [...],
      "submitted": [...],
      "overdue": [...],
      "graded": [...]
    }
  }
}
```

---

### Materials

#### GET /api/v1/materials
Get learning materials with optional filters.

**Query Parameters:**
- `search` - Search query
- `category` - Material category (LECTURE_SLIDES, LECTURE_NOTES, PDF_BOOKS, etc.)
- `course` - Course code (e.g., CSC301)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "mat_123",
      "title": "Object-Oriented Programming - Chapter 1",
      "category": "LECTURE_SLIDES",
      "courseCode": "CSC301",
      "courseName": "Software Engineering",
      "fileName": "CSC301_Ch1_OOP.pdf",
      "fileSize": 2048000,
      "downloads": 142,
      "uploadedBy": "Dr. Sarah Ahmed",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

### Assignments

#### POST /api/v1/assignments/:id/submit
Submit or resubmit an assignment.

**Request Body (multipart/form-data):**
- `file` - Assignment file (PDF, ZIP, etc.)
- `notes` - Optional submission notes

**Response:**
```json
{
  "success": true,
  "data": {
    "submissionId": "sub_456",
    "version": 2,
    "submittedAt": "2024-01-20T14:22:00Z",
    "status": "SUBMITTED"
  }
}
```

---

## Error Responses

All errors follow this format:

```json
{
  "success": false,
  "error": "Error message here",
  "code": "ERROR_CODE"
}
```

**Common Error Codes:**
- `UNAUTHORIZED` - Invalid or missing token
- `FORBIDDEN` - Insufficient permissions
- `NOT_FOUND` - Resource not found
- `VALIDATION_ERROR` - Invalid input data
- `SERVER_ERROR` - Internal server error

---

## Rate Limiting

- 100 requests per 15 minutes per IP
- 429 status code when exceeded
- Rate limit headers included in all responses

---

## Pagination

Endpoints that return lists support pagination:

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 20, max: 100)

**Response:**
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 156,
    "pages": 8
  }
}
```

