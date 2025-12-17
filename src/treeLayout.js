// Tree layout and conversion utilities

const NODE_WIDTH = 120;
const NODE_HEIGHT = 60;
const HORIZONTAL_SPACING = 40;
const VERTICAL_SPACING = 100;

/**
 * Calculate the width needed for a subtree
 */
function calculateSubtreeWidth(node, collapsedNodes) {
  if (!node.children || node.children.length === 0 || collapsedNodes.has(node.id)) {
    return NODE_WIDTH;
  }

  const childrenWidth = node.children.reduce((sum, child) => {
    return sum + calculateSubtreeWidth(child, collapsedNodes);
  }, 0);

  const spacingWidth = (node.children.length - 1) * HORIZONTAL_SPACING;
  return Math.max(NODE_WIDTH, childrenWidth + spacingWidth);
}

/**
 * Layout tree nodes with proper centering
 */
function layoutTree(node, x, y, collapsedNodes, nodes, edges, parentId = null) {
  // Add current node
  nodes.push({
    id: node.id,
    type: 'custom',
    data: { 
      label: node.label,
      hasChildren: node.children && node.children.length > 0,
      isCollapsed: collapsedNodes.has(node.id)
    },
    position: { x, y }
  });

  // Add edge from parent
  if (parentId) {
    edges.push({
      id: `${parentId}-${node.id}`,
      source: parentId,
      target: node.id,
      type: 'smoothstep',
      animated: false
    });
  }

  // If node is collapsed or has no children, don't layout children
  if (!node.children || node.children.length === 0 || collapsedNodes.has(node.id)) {
    return;
  }

  // Calculate total width needed for all children
  const childWidths = node.children.map(child => 
    calculateSubtreeWidth(child, collapsedNodes)
  );
  const totalChildWidth = childWidths.reduce((sum, w) => sum + w, 0) + 
    (node.children.length - 1) * HORIZONTAL_SPACING;

  // Start position for first child (center children under parent)
  let currentX = x - totalChildWidth / 2;

  // Layout each child
  node.children.forEach((child, index) => {
    const childWidth = childWidths[index];
    const childCenterX = currentX + childWidth / 2;
    
    layoutTree(
      child,
      childCenterX,
      y + VERTICAL_SPACING,
      collapsedNodes,
      nodes,
      edges,
      node.id
    );

    currentX += childWidth + HORIZONTAL_SPACING;
  });
}

/**
 * Convert tree data to React Flow nodes and edges
 */
export function convertTreeToFlow(treeData, collapsedNodes = new Set()) {
  const nodes = [];
  const edges = [];

  // Calculate initial width and center the root
  const treeWidth = calculateSubtreeWidth(treeData, collapsedNodes);
  const startX = treeWidth / 2;
  const startY = 50;

  layoutTree(treeData, startX, startY, collapsedNodes, nodes, edges);

  return { nodes, edges };
}
