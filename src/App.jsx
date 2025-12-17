import { useState, useCallback, useMemo, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  useReactFlow,
  ReactFlowProvider,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import './App.css';
import CustomNode from './CustomNode';
import { initialTreeData } from './treeData';
import { convertTreeToFlow } from './treeLayout';

const nodeTypes = {
  custom: CustomNode,
};

function TreeView() {
  const [treeData, setTreeData] = useState(initialTreeData);
  const [collapsedNodes, setCollapsedNodes] = useState(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedNodes, setHighlightedNodes] = useState(new Set());
  const { fitView } = useReactFlow();
  
  // Generate initial nodes and edges
  const initialFlow = useMemo(() => 
    convertTreeToFlow(treeData, collapsedNodes),
    [treeData, collapsedNodes]
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(initialFlow.nodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialFlow.edges);

  // Update nodes and edges when treeData or collapsedNodes changes
  useEffect(() => {
    const { nodes: newNodes, edges: newEdges } = convertTreeToFlow(treeData, collapsedNodes);
    setNodes(newNodes);
    setEdges(newEdges);
  }, [treeData, collapsedNodes, setNodes, setEdges]);

  // Handle search
  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setHighlightedNodes(new Set());
      return;
    }

    const matchedIds = new Set();
    const searchLower = query.toLowerCase();
    
    nodes.forEach(node => {
      if (node.data.label.toLowerCase().includes(searchLower) ||
          node.id.toLowerCase().includes(searchLower)) {
        matchedIds.add(node.id);
      }
    });

    setHighlightedNodes(matchedIds);

    // Auto-zoom to fit search results
    if (matchedIds.size > 0) {
      setTimeout(() => fitView({ padding: 0.2, duration: 800 }), 100);
    }
  }, [nodes, fitView]);

  // Handle node click for expand/collapse
  const handleNodeClick = useCallback((nodeId) => {
    setCollapsedNodes((prev) => {
      const newCollapsed = new Set(prev);
      if (newCollapsed.has(nodeId)) {
        newCollapsed.delete(nodeId);
      } else {
        newCollapsed.add(nodeId);
      }
      return newCollapsed;
    });
  }, []);

  // Handle adding new node
  const handleAddNode = useCallback((parentId) => {
    const addNodeToTree = (node) => {
      if (node.id === parentId) {
        const newNodeId = `${parentId}-child-${Date.now()}`;
        const childCount = node.children.length + 1;
        const newNode = {
          id: newNodeId,
          label: `New ${childCount}`,
          children: []
        };
        return {
          ...node,
          children: [...node.children, newNode]
        };
      }
      if (node.children && node.children.length > 0) {
        return {
          ...node,
          children: node.children.map(addNodeToTree)
        };
      }
      return node;
    };

    setTreeData(prevTree => addNodeToTree(prevTree));
    
    // Expand the parent node if it was collapsed
    setCollapsedNodes(prev => {
      const newCollapsed = new Set(prev);
      newCollapsed.delete(parentId);
      return newCollapsed;
    });
  }, []);

  // Handle deleting a node
  const handleDeleteNode = useCallback((nodeId) => {
    if (nodeId === 'root') return; // Don't delete root

    const deleteNodeFromTree = (node) => {
      if (node.children && node.children.length > 0) {
        const filteredChildren = node.children.filter(child => child.id !== nodeId);
        if (filteredChildren.length !== node.children.length) {
          return {
            ...node,
            children: filteredChildren
          };
        }
        return {
          ...node,
          children: node.children.map(deleteNodeFromTree)
        };
      }
      return node;
    };

    setTreeData(prevTree => deleteNodeFromTree(prevTree));
    
    // Remove from collapsed nodes if it was collapsed
    setCollapsedNodes(prev => {
      const newCollapsed = new Set(prev);
      newCollapsed.delete(nodeId);
      return newCollapsed;
    });
  }, []);

  // Update nodes with click handler, add node handler, delete handler, and search highlights
  const nodesWithHandlers = useMemo(() => 
    nodes.map(node => ({
      ...node,
      data: {
        ...node.data,
        onNodeClick: handleNodeClick,
        onAddNode: handleAddNode,
        onDeleteNode: handleDeleteNode,
        isSearchHighlight: highlightedNodes.has(node.id),
      }
    })),
    [nodes, handleNodeClick, handleAddNode, handleDeleteNode, highlightedNodes]
  );

  // Auto fit view on mount
  useEffect(() => {
    setTimeout(() => fitView({ padding: 0.2, duration: 800 }), 100);
  }, [fitView]);

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <div style={{ 
        position: 'absolute', 
        top: 20, 
        left: 20,
        right: 20,
        zIndex: 10,
        background: 'white',
        padding: '15px 25px',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '20px',
        flexWrap: 'wrap'
      }}>
        <div style={{ flex: 1, minWidth: '200px' }}>
          <h2 style={{ margin: 0, fontSize: '20px', color: '#2d3748', fontWeight: 700 }}>
            Interactive Tree View
          </h2>
          <p style={{ margin: '5px 0 0 0', fontSize: '13px', color: '#718096' }}>
            Click nodes to expand/collapse
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: '250px', maxWidth: '400px' }}>
          <input
            type="text"
            placeholder="🔍 Search nodes..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            style={{
              flex: 1,
              padding: '10px 16px',
              border: '2px solid #e2e8f0',
              borderRadius: '8px',
              fontSize: '14px',
              outline: 'none',
              transition: 'all 0.3s ease',
              background: '#f8fafc'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#f7941d';
              e.target.style.background = 'white';
              e.target.style.boxShadow = '0 0 0 3px rgba(247, 148, 29, 0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#e2e8f0';
              e.target.style.background = '#f8fafc';
              e.target.style.boxShadow = 'none';
            }}
          />
          {highlightedNodes.size > 0 && (
            <span style={{
              background: '#52b788',
              color: 'white',
              padding: '6px 12px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: 600,
              whiteSpace: 'nowrap'
            }}>
              {highlightedNodes.size} found
            </span>
          )}
        </div>
      </div>
      <ReactFlow
        nodes={nodesWithHandlers}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        minZoom={0.2}
        maxZoom={2}
        defaultEdgeOptions={{
          type: 'smoothstep',
          animated: false,
          style: { stroke: '#94a3b8', strokeWidth: 2 }
        }}
        proOptions={{ hideAttribution: true }}
      >
        <Background color="#cbd5e1" gap={16} />
        <Controls showInteractive={false} />
        <MiniMap 
          nodeColor={(node) => {
            if (node.data?.isSearchHighlight) return '#52b788';
            if (node.data?.isCollapsed) return '#f7941d';
            return '#4a5568';
          }}
          maskColor="rgba(0, 0, 0, 0.1)"
        />
      </ReactFlow>
    </div>
  );
}

function App() {
  return (
    <ReactFlowProvider>
      <TreeView />
    </ReactFlowProvider>
  );
}

export default App;
