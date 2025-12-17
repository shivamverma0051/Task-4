# Tree View Backend API

REST API for Interactive Tree View Application built with Node.js and Express.

## Quick Start

### Install Dependencies
```bash
npm install
```

### Run Server
```bash
# Production
npm start

# Development (with auto-reload)
npm run dev
```

Server runs on: `http://localhost:5000`

## API Endpoints

### Get Tree
```
GET /api/tree
```

### Add Node
```
POST /api/tree/:parentId/add
Body: { "label": "Node Name" }
```

### Delete Node
```
DELETE /api/tree/:nodeId
```

### Update Node
```
PUT /api/tree/:nodeId
Body: { "label": "New Name" }
```

### Reset Tree
```
POST /api/tree/reset
```

### Health Check
```
GET /api/health
```

## Technologies

- Express.js
- CORS
- Body-Parser

## Notes

- Currently uses in-memory storage
- For production, integrate with MongoDB/PostgreSQL
- All endpoints return JSON responses
