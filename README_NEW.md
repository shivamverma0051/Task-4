# Interactive Tree View with React Flow

A fully interactive, hierarchical tree visualization built with React and React Flow. Features include expand/collapse functionality, automatic layout recalculation, smooth animations, and clean parent-child centering.

## 📋 Project Overview

This project demonstrates a production-ready tree view component that can be used for organizational charts, file systems, decision trees, or any hierarchical data structure. The implementation focuses on:

- **Clean architecture**: Separation of data, layout logic, and UI components
- **Smooth UX**: Animated transitions and hover effects
- **Automatic layout**: Parent nodes are perfectly centered above their children
- **Dynamic recalculation**: Layout updates automatically when nodes are expanded/collapsed
- **No empty gaps**: Collapsed nodes remove all descendants from view

## 🛠️ Tech Stack

- **React 19.2** - UI framework
- **@xyflow/react** - Powerful library for building node-based interfaces
- **Vite 7.2** - Lightning-fast build tool
- **CSS3** - Custom styling with smooth transitions

## 🚀 How to Run

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Open in browser**:
   Navigate to `http://localhost:5173`

4. **Build for production**:
   ```bash
   npm run build
   ```

## ✨ Key Features

### 1. Hierarchical Tree Structure
- Tree data defined in JSON format with nested children
- Sample tree includes Root → A(A1, A2), B(B1, B2)

### 2. Custom Tree Layout Algorithm
- Parents are automatically centered above their children
- Siblings maintain equal horizontal spacing
- Fixed vertical spacing between levels
- No complex algorithms - simple, readable code

### 3. Expand/Collapse Functionality
- Click any node to toggle visibility of its descendants
- Orange indicator shows expand (+) or collapse (−) state
- Collapsed nodes hide ALL descendants recursively

### 4. Automatic Layout Recalculation
- Layout updates instantly when nodes are toggled
- No empty gaps remain after collapsing
- Smooth transitions between states

### 5. Custom Node UI
- Dark themed rectangular nodes
- Orange collapse indicators
- Hover effects with smooth animations
- Connection handles for edges

### 6. Smooth Animations
- CSS transitions for node transforms
- Hover state animations
- Professional, polished feel

## 📁 Project Structure

```
tree-view-app/
├── src/
│   ├── App.jsx              # Main app component with React Flow
│   ├── App.css              # Global styles
│   ├── CustomNode.jsx       # Custom node component
│   ├── CustomNode.css       # Node styling
│   ├── treeData.js          # Sample tree data structure
│   ├── treeLayout.js        # Layout algorithm logic
│   └── main.jsx             # Entry point
├── package.json
└── README.md
```

## 🎯 Implementation Highlights

### Tree Layout Algorithm
The layout algorithm (`treeLayout.js`) calculates positions based on:
1. **Subtree width calculation** - recursively measures space needed
2. **Parent centering** - positions parent at midpoint of children
3. **Sibling spacing** - maintains consistent gaps between nodes
4. **Level spacing** - fixed vertical distance between generations

### State Management
- Uses `useState` for collapsed node tracking
- `useMemo` for efficient recalculation
- Callback handlers passed through node data

### React Flow Integration
- Custom node types with `nodeTypes` prop
- Smooth step edges for organic connections
- Background grid and controls for navigation
- MiniMap for overview of large trees

## 🔄 How Expand/Collapse Works

1. User clicks a node
2. Node ID is added/removed from `collapsedNodes` Set
3. `convertTreeToFlow` is called with updated collapsed state
4. Layout algorithm skips children of collapsed nodes
5. React Flow receives new nodes/edges and animates the transition

## 🎨 Customization

### Change Tree Data
Edit `src/treeData.js` to modify the tree structure:

```javascript
export const initialTreeData = {
  id: 'root',
  label: 'Your Root',
  children: [...]
};
```

### Adjust Spacing
Modify constants in `src/treeLayout.js`:

```javascript
const NODE_WIDTH = 120;
const NODE_HEIGHT = 60;
const HORIZONTAL_SPACING = 40;
const VERTICAL_SPACING = 100;
```

### Change Styling
Update colors and effects in `src/CustomNode.css`

## 📸 Features Demonstrated

Based on the requirements:
- ✅ Proper parent-child centering (see attached images)
- ✅ Clean horizontal and vertical spacing
- ✅ Expand/collapse with orange indicators
- ✅ Automatic layout recalculation (no empty gaps)
- ✅ Custom node UI with hover effects
- ✅ Smooth animations

## 📝 License

MIT

## 👤 Author

Senior Frontend Engineer - Task 4 Implementation
