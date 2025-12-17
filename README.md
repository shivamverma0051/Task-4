# Interactive Tree View Application

<div align="center">

![Tree View](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![React Flow](https://img.shields.io/badge/React_Flow-11.x-FF6B6B?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.18-000000?style=for-the-badge&logo=express&logoColor=white)

**A fully interactive, hierarchical tree visualization built with React Flow and Node.js backend**

[Features](#-features) • [Demo](#-demo) • [Installation](#-installation) • [API Documentation](#-api-documentation) • [Project Structure](#-project-structure)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Demo](#-demo)
- [Tech Stack](#️-tech-stack)
- [Installation](#-installation)
- [Project Structure](#-project-structure)
- [Application Flow](#-application-flow)
- [API Documentation](#-api-documentation)
- [Usage Guide](#-usage-guide)
- [Customization](#-customization)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

This is a production-ready, interactive tree visualization application that allows users to:
- Visualize hierarchical data structures (organizational charts, file systems, decision trees)
- Dynamically add and delete nodes
- Expand/collapse branches
- Search and highlight nodes
- Auto-zoom and pan for large trees
- Persist tree state via backend API

The project consists of two parts:
1. **Frontend**: React + React Flow + Vite
2. **Backend**: Node.js + Express REST API

---

## ✨ Features

### 🎨 Frontend Features
- ✅ **Complete Binary Tree Structure** - Perfectly balanced tree visualization
- ✅ **Dynamic Node Operations**
  - 🟢 Add child nodes
  - 🔴 Delete nodes
  - 🟠 Expand/Collapse branches
- ✅ **Search & Highlight** - Real-time search with auto-zoom
- ✅ **Hover Effects** - Interactive highlighting on nodes and edges
- ✅ **Selection State** - Visual feedback for selected nodes
- ✅ **Smooth Animations** - CSS transitions for all interactions
- ✅ **Auto Layout** - Parent-child centering with proper spacing
- ✅ **Responsive Design** - Works on all screen sizes
- ✅ **MiniMap Navigation** - Bird's eye view with color coding

### 🔧 Backend Features
- ✅ **RESTful API** - CRUD operations for tree nodes
- ✅ **In-Memory Storage** - Fast data access (easily replaceable with DB)
- ✅ **CORS Enabled** - Frontend-backend communication
- ✅ **Error Handling** - Comprehensive error responses
- ✅ **Health Check** - Server status endpoint

---

## 🎥 Demo

```
Root
 ├─ A
 │   ├─ A1
 │   │   ├─ A1-1
 │   │   └─ A1-2
 │   └─ A2
 │       ├─ A2-1
 │       └─ A2-2
 └─ B
     ├─ B1
     │   ├─ B1-1
     │   └─ B1-2
     └─ B2
         ├─ B2-1
         └─ B2-2
```

**Node Actions:**
- 🟢 **Green (+)** - Add child node
- 🔴 **Red (−)** - Delete node
- 🟠 **Orange (▲/▼)** - Collapse/Expand children

---

## 🛠️ Tech Stack

### Frontend
- **React 19.2** - UI library
- **@xyflow/react** - Node-based interface library
- **Vite 7.2** - Build tool
- **CSS3** - Styling with animations

### Backend
- **Node.js 18+** - Runtime environment
- **Express 4.18** - Web framework
- **CORS** - Cross-origin resource sharing
- **Body-Parser** - Request parsing

---

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm installed
- Git installed

### Quick Start

#### 1️⃣ Clone the Repository
```bash
git clone https://github.com/shivamverma0051/Task-4.git
cd Task-4/tree-view-app
```

#### 2️⃣ Install Frontend Dependencies
```bash
npm install
```

#### 3️⃣ Install Backend Dependencies
```bash
cd server
npm install
cd ..
```

#### 4️⃣ Run Backend Server
```bash
cd server
npm start
# Or use nodemon for development
npm run dev
```
Backend will run on: `http://localhost:5000`

#### 5️⃣ Run Frontend (in a new terminal)
```bash
npm run dev
```
Frontend will run on: `http://localhost:5173`

#### 6️⃣ Open in Browser
Navigate to: `http://localhost:5173`

---

## 📁 Project Structure

```
tree-view-app/
│
├── 📂 server/                    # Backend (Node.js + Express)
│   ├── server.js                # Main server file with API routes
│   ├── package.json             # Backend dependencies
│   └── README.md                # Backend documentation
│
├── 📂 src/                       # Frontend source code
│   ├── App.jsx                  # Main React component
│   ├── App.css                  # Global styles
│   ├── CustomNode.jsx           # Custom tree node component
│   ├── CustomNode.css           # Node styling
│   ├── treeData.js              # Initial tree data structure
│   ├── treeLayout.js            # Tree layout algorithm
│   ├── main.jsx                 # App entry point
│   └── index.css                # Base styles
│
├── 📂 public/                    # Static assets
│
├── package.json                 # Frontend dependencies
├── vite.config.js               # Vite configuration
├── eslint.config.js             # ESLint configuration
├── index.html                   # HTML template
└── README.md                    # This file
```

---

## 🔄 Application Flow

### System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      USER INTERFACE                      │
│                   (React + React Flow)                   │
│                                                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │  Search  │  │   Add    │  │  Delete  │             │
│  │   Bar    │  │   Node   │  │   Node   │             │
│  └──────────┘  └──────────┘  └──────────┘             │
│                                                          │
│  ┌────────────────────────────────────────────────┐    │
│  │         Interactive Tree Canvas                 │    │
│  │  ┌────┐     ┌────┐     ┌────┐                 │    │
│  │  │Node│────│Node│────│Node│                 │    │
│  │  └────┘     └────┘     └────┘                 │    │
│  └────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
                   HTTP Requests
                   (REST API)
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                    BACKEND SERVER                        │
│                   (Node.js + Express)                    │
│                                                          │
│  ┌──────────────────────────────────────────────┐      │
│  │            API Routes                         │      │
│  │  • GET    /api/tree                          │      │
│  │  • GET    /api/tree/:nodeId                  │      │
│  │  • POST   /api/tree/:parentId/add            │      │
│  │  • DELETE /api/tree/:nodeId                  │      │
│  │  • PUT    /api/tree/:nodeId                  │      │
│  │  • POST   /api/tree/reset                    │      │
│  └──────────────────────────────────────────────┘      │
│                          │                               │
│                          ▼                               │
│  ┌──────────────────────────────────────────────┐      │
│  │        In-Memory Data Storage                 │      │
│  │        (Tree Data Structure)                  │      │
│  └──────────────────────────────────────────────┘      │
└─────────────────────────────────────────────────────────┘
```

### Data Flow

1. **User Interaction** → User clicks button (Add/Delete/Collapse)
2. **State Update** → React state updates immediately (optimistic UI)
3. **API Call** → Frontend sends HTTP request to backend
4. **Backend Processing** → Server processes request and updates tree
5. **Response** → Backend returns updated tree data
6. **UI Update** → Frontend re-renders with new data
7. **Layout Recalculation** → Tree layout algorithm adjusts positions
8. **Animation** → Smooth transition to new state

### Component Hierarchy

```
<ReactFlowProvider>
  └── <TreeView>
        ├── <SearchBar />
        ├── <ReactFlow>
        │     ├── <CustomNode /> (multiple instances)
        │     │     ├── Add Button (+)
        │     │     ├── Delete Button (−)
        │     │     └── Collapse Button (▲/▼)
        │     ├── <Background />
        │     ├── <Controls />
        │     └── <MiniMap />
        └── <EdgeConnections />
```

---

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. Get Entire Tree
```http
GET /api/tree
```
**Response:**
```json
{
  "success": true,
  "data": {
    "id": "root",
    "label": "Root",
    "children": [...]
  }
}
```

#### 2. Get Specific Node
```http
GET /api/tree/:nodeId
```
**Response:**
```json
{
  "success": true,
  "data": {
    "id": "a1",
    "label": "A1",
    "children": [...]
  }
}
```

#### 3. Add Child Node
```http
POST /api/tree/:parentId/add
Content-Type: application/json

{
  "label": "New Node"
}
```
**Response:**
```json
{
  "success": true,
  "message": "Node added successfully",
  "data": {
    "tree": {...},
    "newNode": {...}
  }
}
```

#### 4. Delete Node
```http
DELETE /api/tree/:nodeId
```
**Response:**
```json
{
  "success": true,
  "message": "Node deleted successfully",
  "data": {...}
}
```

#### 5. Update Node Label
```http
PUT /api/tree/:nodeId
Content-Type: application/json

{
  "label": "Updated Label"
}
```
**Response:**
```json
{
  "success": true,
  "message": "Node updated successfully",
  "data": {...}
}
```

#### 6. Reset Tree
```http
POST /api/tree/reset
```
**Response:**
```json
{
  "success": true,
  "message": "Tree reset to initial state",
  "data": {...}
}
```

#### 7. Health Check
```http
GET /api/health
```
**Response:**
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2025-12-18T00:00:00.000Z"
}
```

---

## 📖 Usage Guide

### Basic Operations

#### Search Nodes
1. Type in the search bar at the top
2. Matching nodes will highlight in **green** with pulse animation
3. Tree auto-zooms to show all matches

#### Add Node
1. Click the **🟢 green (+)** button on any node
2. A new child node appears immediately
3. Parent node expands automatically

#### Delete Node
1. Click the **🔴 red (−)** button on any node
2. Node and all its descendants are removed
3. Root node cannot be deleted

#### Collapse/Expand
1. Click the **🟠 orange (▲/▼)** button
2. Children hide/show with smooth animation
3. Layout recalculates automatically

#### Navigation
- **Zoom**: Mouse wheel or control buttons
- **Pan**: Click and drag canvas
- **Fit View**: Click fit button in controls
- **MiniMap**: Click areas to jump

---

## 🎨 Customization

### Adjust Tree Spacing
Edit `src/treeLayout.js`:
```javascript
const NODE_WIDTH = 120;
const NODE_HEIGHT = 60;
const HORIZONTAL_SPACING = 40;
const VERTICAL_SPACING = 100;
```

### Change Colors
Edit `src/CustomNode.css`:
```css
.custom-node {
  background: #4a5568; /* Node background */
}

.add-node-btn {
  background: #52b788; /* Add button */
}

.delete-node-btn {
  background: #e63946; /* Delete button */
}
```

### Modify Initial Tree
Edit `src/treeData.js` to change the default tree structure.

### Backend Port
Edit `server/server.js`:
```javascript
const PORT = process.env.PORT || 5000;
```

---

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy the 'dist' folder
```

### Backend (Heroku/Railway)
```bash
cd server
# Follow platform-specific deployment guide
```

### Environment Variables
```env
PORT=5000
NODE_ENV=production
```

---

## 🧪 Testing

### Test Backend API
```bash
# Health check
curl http://localhost:5000/api/health

# Get tree
curl http://localhost:5000/api/tree

# Add node
curl -X POST http://localhost:5000/api/tree/root/add \
  -H "Content-Type: application/json" \
  -d '{"label":"Test Node"}'
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License.

---

## 👤 Author

**Shivam Verma**
- GitHub: [@shivamverma0051](https://github.com/shivamverma0051)

---

## 🙏 Acknowledgments

- [React Flow](https://reactflow.dev/) - Amazing node-based UI library
- [Vite](https://vitejs.dev/) - Lightning-fast build tool
- [Express](https://expressjs.com/) - Minimal web framework

---

## 📞 Support

For issues and questions:
- Create an [Issue](https://github.com/shivamverma0051/Task-4/issues)
- Contact: [Your Email]

---

<div align="center">

**⭐ Star this repo if you found it helpful!**

Made with ❤️ by Shivam Verma

</div>
