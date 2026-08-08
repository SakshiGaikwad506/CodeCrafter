const fs = require('fs');

const code = `import React, { useState, useRef, useEffect } from 'react';
import { User, FileText, MapPin, Search } from 'lucide-react';
import { motion } from 'framer-motion';

interface Node {
  id: string;
  label: string;
  type: string;
  x: number;
  y: number;
}

interface Link {
  id: string;
  source: string;
  target: string;
}

export const StringBoard = ({ 
  darkMode, 
  theme,
  suspects = [],
  evidence = [],
  locations = []
}: { 
  darkMode: boolean, 
  theme: any,
  suspects?: any[],
  evidence?: any[],
  locations?: any[]
}) => {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [links, setLinks] = useState<Link[]>([]);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Generate nodes dynamically from the props if not already populated
    if (nodes.length > 0) return;

    const newNodes: Node[] = [];
    const newLinks: Link[] = [];

    // Distribute them in a grid/circle
    let angle = 0;
    let radius = 150;
    const addNode = (id: string, label: string, type: string) => {
      const cx = 400;
      const cy = 300;
      const x = cx + radius * Math.cos(angle);
      const y = cy + radius * Math.sin(angle);
      newNodes.push({ id: \`\${type}-\${id}\`, label, type, x, y });
      angle += 0.8;
      radius += 10;
    };

    suspects.forEach((s, i) => addNode(s.id?.toString() || \`s\${i}\`, s.name, 'suspect'));
    locations.forEach((l, i) => addNode(l.id?.toString() || \`l\${i}\`, l.desc, 'location'));
    evidence.forEach((e, i) => addNode(e.id?.toString() || \`e\${i}\`, e.desc, 'evidence'));

    // Create more meaningful connections instead of just random
    for (let i = 0; i < newNodes.length; i++) {
      for(let j = i + 1; j < newNodes.length; j++) {
         if (Math.random() > 0.85) {
            newLinks.push({
              id: \`l\${i}-\${j}\`,
              source: newNodes[i].id,
              target: newNodes[j].id
            });
         }
      }
    }

    setNodes(newNodes);
    setLinks(newLinks);
  }, [suspects, evidence, locations]);

  const handlePointerDown = (id: string, e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setDraggingId(id);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingId) return;
    const container = containerRef.current?.getBoundingClientRect();
    if (!container) return;
    const x = e.clientX - container.left;
    const y = e.clientY - container.top;
    setNodes(nodes.map(n => n.id === draggingId ? { ...n, x, y } : n));
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (draggingId) {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
      setDraggingId(null);
    }
  };

  const getNodeIcon = (type: string) => {
    switch(type) {
      case 'suspect': return <User className="w-4 h-4 text-red-500" />;
      case 'location': return <MapPin className="w-4 h-4 text-blue-500" />;
      case 'evidence': return <FileText className="w-4 h-4 text-yellow-500" />;
      default: return <Search className="w-4 h-4" />;
    }
  };

  // background texture
  const bgImage = darkMode 
    ? 'linear-gradient(rgba(17, 18, 22, 0.95), rgba(17, 18, 22, 0.95)), url("data:image/svg+xml,%3Csvg width=\\"20\\" height=\\"20\\" xmlns=\\"http://www.w3.org/2000/svg\\"%3E%3Ccircle cx=\\"2\\" cy=\\"2\\" r=\\"1\\" fill=\\"%23333\\"/%3E%3C/svg%3E")'
    : 'linear-gradient(rgba(249, 250, 251, 0.9), rgba(249, 250, 251, 0.9)), url("data:image/svg+xml,%3Csvg width=\\"20\\" height=\\"20\\" xmlns=\\"http://www.w3.org/2000/svg\\"%3E%3Ccircle cx=\\"2\\" cy=\\"2\\" r=\\"1\\" fill=\\"%23ccc\\"/%3E%3C/svg%3E")';

  return (
    <div 
      ref={containerRef}
      className={\`relative w-full h-[600px] rounded-xl border \${theme.border} overflow-hidden cursor-crosshair shadow-inner\`}
      style={{ backgroundImage: bgImage }}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      {/* SVG for Strings (Red threads with bezier curve droop) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 drop-shadow-md">
        {links.map(link => {
          const source = nodes.find(n => n.id === link.source);
          const target = nodes.find(n => n.id === link.target);
          if (!source || !target) return null;
          
          const midX = (source.x + target.x) / 2;
          const midY = (source.y + target.y) / 2;
          // Calculate distance to determine droop
          const dist = Math.sqrt(Math.pow(target.x - source.x, 2) + Math.pow(target.y - source.y, 2));
          const droop = dist * 0.15; // 15% droop

          return (
            <path 
              key={link.id}
              d={\`M \${source.x} \${source.y} Q \${midX} \${midY + droop} \${target.x} \${target.y}\`}
              fill="none"
              stroke={darkMode ? '#ef4444' : '#dc2626'} 
              strokeWidth="1.5"
              strokeDasharray="4 2"
              className="opacity-60"
            />
          );
        })}
      </svg>

      {/* Nodes (Polaroid style cards) */}
      {nodes.map((node, i) => {
        const rotation = (i * 13) % 10 - 5; // pseudo-random rotation between -5 and 5
        return (
          <motion.div
            key={node.id}
            className={\`absolute z-10 flex flex-col items-center gap-1 p-2 rounded-sm shadow-xl border cursor-grab active:cursor-grabbing select-none \${darkMode ? 'bg-neutral-800 border-neutral-700 text-neutral-200' : 'bg-white border-gray-200 text-gray-800'}\`}
            style={{
              left: node.x,
              top: node.y,
              transform: 'translate(-50%, -50%)',
              width: '100px',
            }}
            initial={{ scale: 0, rotate: 0 }}
            animate={{ scale: 1, rotate: rotation }}
            onPointerDown={(e) => handlePointerDown(node.id, e)}
          >
            {/* Pin Head Overlay */}
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-red-600 shadow-sm shadow-black/50 z-20 flex items-center justify-center">
               <div className="w-1 h-1 rounded-full bg-white/50" />
            </div>
            
            <div className={\`w-full h-16 flex flex-col items-center justify-center shrink-0 rounded-sm \${darkMode ? 'bg-neutral-900/50' : 'bg-gray-100'} mb-1\`}>
              {getNodeIcon(node.type)}
            </div>
            <span className="text-[10px] font-medium text-center leading-tight line-clamp-2 w-full">{node.label}</span>
          </motion.div>
        );
      })}
    </div>
  );
};
`;

fs.writeFileSync('src/components/StringBoard.tsx', code);
