const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// In-memory database (replace with actual DB in production)
let treeData = {
  id: 'root',
  label: 'Root',
  children: [
    {
      id: 'a',
      label: 'A',
      children: [
        {
          id: 'a1',
          label: 'A1',
          children: [
            { id: 'a1-1', label: 'A1-1', children: [] },
            { id: 'a1-2', label: 'A1-2', children: [] }
          ]
        },
        {
          id: 'a2',
          label: 'A2',
          children: [
            { id: 'a2-1', label: 'A2-1', children: [] },
            { id: 'a2-2', label: 'A2-2', children: [] }
          ]
        }
      ]
    },
    {
      id: 'b',
      label: 'B',
      children: [
        {
          id: 'b1',
          label: 'B1',
          children: [
            { id: 'b1-1', label: 'B1-1', children: [] },
            { id: 'b1-2', label: 'B1-2', children: [] }
          ]
        },
        {
          id: 'b2',
          label: 'B2',
          children: [
            { id: 'b2-1', label: 'B2-1', children: [] },
            { id: 'b2-2', label: 'B2-2', children: [] }
          ]
        }
      ]
    }
  ]
};

// Helper function to find node by ID
function findNode(tree, nodeId) {
  if (tree.id === nodeId) return tree;
  if (tree.children) {
    for (let child of tree.children) {
      const found = findNode(child, nodeId);
      if (found) return found;
    }
  }
  return null;
}

// Helper function to find parent of a node
function findParent(tree, nodeId, parent = null) {
  if (tree.id === nodeId) return parent;
  if (tree.children) {
    for (let child of tree.children) {
      const found = findParent(child, nodeId, tree);
      if (found) return found;
    }
  }
  return null;
}

// Routes

// GET /api/tree - Get entire tree structure
app.get('/api/tree', (req, res) => {
  res.json({
    success: true,
    data: treeData
  });
});

// GET /api/tree/:nodeId - Get specific node
app.get('/api/tree/:nodeId', (req, res) => {
  const { nodeId } = req.params;
  const node = findNode(treeData, nodeId);
  
  if (node) {
    res.json({
      success: true,
      data: node
    });
  } else {
    res.status(404).json({
      success: false,
      message: 'Node not found'
    });
  }
});

// POST /api/tree/:parentId/add - Add new child node
app.post('/api/tree/:parentId/add', (req, res) => {
  const { parentId } = req.params;
  const { label } = req.body;
  
  const parent = findNode(treeData, parentId);
  
  if (!parent) {
    return res.status(404).json({
      success: false,
      message: 'Parent node not found'
    });
  }
  
  const newNodeId = `${parentId}-child-${Date.now()}`;
  const newNode = {
    id: newNodeId,
    label: label || `New ${parent.children.length + 1}`,
    children: []
  };
  
  parent.children.push(newNode);
  
  res.json({
    success: true,
    message: 'Node added successfully',
    data: {
      tree: treeData,
      newNode: newNode
    }
  });
});

// DELETE /api/tree/:nodeId - Delete a node
app.delete('/api/tree/:nodeId', (req, res) => {
  const { nodeId } = req.params;
  
  if (nodeId === 'root') {
    return res.status(400).json({
      success: false,
      message: 'Cannot delete root node'
    });
  }
  
  const parent = findParent(treeData, nodeId);
  
  if (!parent) {
    return res.status(404).json({
      success: false,
      message: 'Node not found'
    });
  }
  
  parent.children = parent.children.filter(child => child.id !== nodeId);
  
  res.json({
    success: true,
    message: 'Node deleted successfully',
    data: treeData
  });
});

// PUT /api/tree/:nodeId - Update node label
app.put('/api/tree/:nodeId', (req, res) => {
  const { nodeId } = req.params;
  const { label } = req.body;
  
  const node = findNode(treeData, nodeId);
  
  if (!node) {
    return res.status(404).json({
      success: false,
      message: 'Node not found'
    });
  }
  
  node.label = label;
  
  res.json({
    success: true,
    message: 'Node updated successfully',
    data: treeData
  });
});

// POST /api/tree/reset - Reset tree to initial state
app.post('/api/tree/reset', (req, res) => {
  treeData = {
    id: 'root',
    label: 'Root',
    children: [
      {
        id: 'a',
        label: 'A',
        children: [
          {
            id: 'a1',
            label: 'A1',
            children: [
              { id: 'a1-1', label: 'A1-1', children: [] },
              { id: 'a1-2', label: 'A1-2', children: [] }
            ]
          },
          {
            id: 'a2',
            label: 'A2',
            children: [
              { id: 'a2-1', label: 'A2-1', children: [] },
              { id: 'a2-2', label: 'A2-2', children: [] }
            ]
          }
        ]
      },
      {
        id: 'b',
        label: 'B',
        children: [
          {
            id: 'b1',
            label: 'B1',
            children: [
              { id: 'b1-1', label: 'B1-1', children: [] },
              { id: 'b1-2', label: 'B1-2', children: [] }
            ]
          },
          {
            id: 'b2',
            label: 'B2',
            children: [
              { id: 'b2-1', label: 'B2-1', children: [] },
              { id: 'b2-2', label: 'B2-2', children: [] }
            ]
          }
        ]
      }
    ]
  };
  
  res.json({
    success: true,
    message: 'Tree reset to initial state',
    data: treeData
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: err.message
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📊 API Documentation: http://localhost:${PORT}/api/tree`);
});

module.exports = app;
