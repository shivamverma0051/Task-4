import React from 'react';
import { Handle, Position } from '@xyflow/react';
import './CustomNode.css';

const CustomNode = ({ data, id, selected }) => {
  const handleAddNode = (e) => {
    e.stopPropagation();
    if (data.onAddNode) {
      data.onAddNode(id);
    }
  };

  const handleDeleteNode = (e) => {
    e.stopPropagation();
    if (data.onDeleteNode) {
      data.onDeleteNode(id);
    }
  };

  const handleToggleCollapse = (e) => {
    e.stopPropagation();
    if (data.onNodeClick) {
      data.onNodeClick(id);
    }
  };

  const isHighlighted = data.isSearchHighlight;
  const isRoot = id === 'root';

  return (
    <div 
      className={`custom-node ${data.hasChildren ? 'has-children' : ''} ${selected ? 'selected' : ''} ${isHighlighted ? 'search-highlight' : ''}`}
    >
      <Handle type="target" position={Position.Top} />
      
      <div className="node-content">
        <span className="node-label">{data.label}</span>
        <div className="node-actions">
          <button 
            className="add-node-btn"
            onClick={handleAddNode}
            title="Add child node"
          >
            +
          </button>
          {!isRoot && (
            <button 
              className="delete-node-btn"
              onClick={handleDeleteNode}
              title="Delete this node"
            >
              −
            </button>
          )}
          {data.hasChildren && (
            <button 
              className="collapse-btn"
              onClick={handleToggleCollapse}
              title={data.isCollapsed ? 'Expand' : 'Collapse'}
            >
              {data.isCollapsed ? '▼' : '▲'}
            </button>
          )}
        </div>
      </div>
      
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default CustomNode;
