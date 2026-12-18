# Performance Optimization Guide

## Overview
This guide covers performance optimization strategies for the JU Software Engineering Portal.

## Frontend Optimizations

### 1. Asset Optimization

#### Image Optimization
- Use WebP format for images where supported
- Implement lazy loading for images below the fold
- Compress images using tools like ImageOptim or TinyPNG
- Use appropriate image dimensions (don't scale down large images with CSS)

```html
<!-- Lazy loading example -->
<img src="placeholder.jpg" data-src="actual-image.jpg" loading="lazy" alt="...">
```

#### CSS Optimization
- Minify CSS in production
- Remove unused CSS with PurgeCSS
- Use CSS containment for independent components
- Defer non-critical CSS

```html
<link rel="preload" href="critical.css" as="style">
<link rel="stylesheet" href="non-critical.css" media="print" onload="this.media='all'">
```

#### JavaScript Optimization
- Minify and bundle JavaScript
- Use code splitting for large applications
- Defer non-critical JavaScript
- Use tree-shaking to eliminate dead code

### 2. Rendering Optimizations

#### Reduce Reflows and Repaints
```javascript
// Bad: Multiple reflows
element.style.width = '100px';
element.style.height = '100px';
element.style.padding = '10px';

// Good: Single reflow
element.style.cssText = 'width: 100px; height: 100px; padding: 10px;';
```

#### Virtual Scrolling
For long lists (1000+ items), implement virtual scrolling:
- Only render visible items
- Reuse DOM elements
- Calculate scroll position dynamically

#### Debouncing and Throttling
```javascript
// Debounce search input
const debouncedSearch = debounce((query) => {
  performSearch(query);
}, 300);

searchInput.addEventListener('input', (e) => {
  debouncedSearch(e.target.value);
});
```

### 3. Network Optimizations

#### HTTP/2 and HTTP/3
- Enable HTTP/2 on server
- Use server push for critical resources
- Optimize connection pooling

#### Caching Strategy
```javascript
// Service Worker caching
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
```

#### Resource Hints
```html
<link rel="dns-prefetch" href="https://api.example.com">
<link rel="preconnect" href="https://cdn.example.com">
<link rel="prefetch" href="/next-page-assets.js">
```

## Backend Optimizations

### 1. Database Optimization

#### Indexing
```javascript
// Create indexes on frequently queried fields
db.assignments.createIndex({ studentId: 1, status: 1 });
db.materials.createIndex({ courseCode: 1, category: 1 });
```

#### Query Optimization
```javascript
// Bad: Fetching all fields
const assignments = await Assignment.find({ studentId });

// Good: Select only needed fields
const assignments = await Assignment.find({ studentId })
  .select('title dueDate status')
  .lean();
```

#### Connection Pooling
```javascript
mongoose.connect(MONGODB_URI, {
  maxPoolSize: 10,
  minPoolSize: 2,
  socketTimeoutMS: 45000
});
```

### 2. API Optimizations

#### Response Compression
```javascript
const compression = require('compression');
app.use(compression());
```

#### Pagination
```javascript
app.get('/api/assignments', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const assignments = await Assignment.find()
    .skip(skip)
    .limit(limit);
  
  res.json({ data: assignments, page, limit });
});
```

#### Caching with Redis
```javascript
const redis = require('redis');
const client = redis.createClient();

// Cache frequently accessed data
app.get('/api/courses', async (req, res) => {
  const cached = await client.get('courses');
  if (cached) {
    return res.json(JSON.parse(cached));
  }

  const courses = await Course.find();
  await client.setEx('courses', 3600, JSON.stringify(courses));
  res.json(courses);
});
```

### 3. Rate Limiting
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

## Monitoring and Metrics

### 1. Core Web Vitals

Target metrics:
- **LCP (Largest Contentful Paint)**: < 2.5s
- **FID (First Input Delay)**: < 100ms
- **CLS (Cumulative Layout Shift)**: < 0.1

### 2. Performance Monitoring Tools

- Chrome DevTools Lighthouse
- WebPageTest
- Google PageSpeed Insights
- New Relic / Datadog for backend

### 3. Custom Performance Marks
```javascript
// Mark performance milestones
performance.mark('dashboard-render-start');
renderDashboard();
performance.mark('dashboard-render-end');

performance.measure(
  'dashboard-render',
  'dashboard-render-start',
  'dashboard-render-end'
);
```

## Load Testing

```bash
# Using Apache Bench
ab -n 1000 -c 10 http://localhost:3000/api/assignments

# Using Artillery
artillery quick --count 10 --num 50 http://localhost:3000/
```

## Performance Checklist

- [ ] Images optimized and lazy-loaded
- [ ] CSS minified and critical CSS inlined
- [ ] JavaScript minified and deferred
- [ ] Gzip/Brotli compression enabled
- [ ] HTTP/2 enabled
- [ ] Database indexes created
- [ ] API responses cached
- [ ] CDN configured for static assets
- [ ] Service worker implemented
- [ ] Performance monitoring setup
- [ ] Regular performance audits scheduled

## Results Expected

After implementing these optimizations:
- **Initial Load Time**: < 2 seconds
- **Time to Interactive**: < 3 seconds
- **Lighthouse Score**: > 90
- **API Response Time**: < 200ms (avg)
- **Database Query Time**: < 50ms (avg)

