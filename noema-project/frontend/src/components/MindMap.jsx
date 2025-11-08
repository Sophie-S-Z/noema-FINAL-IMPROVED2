import React, { useCallback, useMemo, useEffect, useState } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  MarkerType,
  Panel,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Network, Sparkles, Lightbulb, Zap, Brain, Stars } from 'lucide-react';

// Luxury Theme Node with premium styling and dynamic sizing
const CustomThemeNode = ({ data }) => {
  return (
    <div className="relative group">
      {/* Premium glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-sage-400 via-sage-500 to-sage-600 rounded-2xl blur-2xl opacity-30 group-hover:opacity-60 transition-opacity duration-500 animate-pulse-gentle"></div>
      
      {/* Luxury border effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-sage-300 via-transparent to-sage-300 opacity-40"></div>
      
      {/* Main premium node - DYNAMIC WIDTH */}
      <div className="relative px-8 py-6 rounded-2xl shadow-2xl border-2 bg-gradient-to-br from-sage-800 via-sage-900 to-stone-900 border-sage-500 text-white w-auto hover:scale-110 transition-all duration-500 backdrop-blur-sm" style={{ minWidth: '280px', maxWidth: '400px' }}>
        {/* Premium header */}
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 rounded-lg bg-gradient-to-br from-amber-400 to-yellow-500 shadow-lg">
            <Stars size={14} className="text-amber-900" />
          </div>
          <div className="text-[10px] font-black uppercase tracking-[0.2em] bg-gradient-to-r from-amber-300 to-yellow-200 bg-clip-text text-transparent">
            Theme
          </div>
        </div>
        
        {/* Title - WORD WRAP */}
        <div className="text-xl font-black leading-tight mb-3 drop-shadow-lg break-words">
          {data.label}
        </div>
        
        {/* Insight section - WORD WRAP */}
        {data.insight && (
          <div className="mt-4 pt-4 border-t border-sage-600/50">
            <div className="flex items-start gap-2">
              <Lightbulb size={14} className="mt-0.5 flex-shrink-0 text-amber-300 drop-shadow-lg animate-pulse-gentle" />
              <div className="text-[11px] opacity-95 italic leading-relaxed text-sage-100 break-words">
                {data.insight}
              </div>
            </div>
          </div>
        )}
        
        {/* Premium note count badge */}
        <div className="absolute -top-2 -right-2 px-3 py-1.5 bg-gradient-to-br from-amber-400 via-yellow-400 to-amber-500 rounded-full flex items-center justify-center text-xs font-black shadow-xl border-2 border-amber-300">
          {data.noteCount || 0}
        </div>
        
        {/* Corner decorations */}
        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-amber-400/50 rounded-tl-2xl"></div>
        <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-amber-400/50 rounded-br-2xl"></div>
      </div>
    </div>
  );
};

// Premium Note Node (User Input) - DYNAMIC SIZE
const CustomNoteNode = ({ data }) => {
  return (
    <div className="relative group">
      {/* Subtle glow for user notes */}
      <div className="absolute inset-0 bg-stone-300 rounded-xl blur-lg opacity-0 group-hover:opacity-40 transition-opacity duration-300"></div>
      
      <div className="relative px-5 py-4 rounded-xl shadow-xl border-2 bg-gradient-to-br from-white via-stone-50 to-white border-stone-300 text-stone-900 w-auto hover:shadow-2xl hover:border-sage-400 hover:-translate-y-2 hover:scale-105 transition-all duration-400 backdrop-blur-sm" style={{ minWidth: '220px', maxWidth: '320px' }}>
        {/* User badge */}
        <div className="absolute -top-2 -left-2 px-2 py-0.5 bg-gradient-to-r from-stone-600 to-stone-700 text-white text-[9px] font-bold rounded-full shadow-lg">
          YOU
        </div>
        
        {/* DYNAMIC TEXT WITH WORD WRAP */}
        <div className="text-sm font-normal leading-relaxed text-stone-800 break-words whitespace-normal">
          {data.label}
        </div>
        
        {/* Premium corner accent */}
        <div className="absolute top-2 right-2 w-2 h-2 bg-gradient-to-br from-stone-400 to-stone-500 rounded-full opacity-60"></div>
      </div>
    </div>
  );
};

// PREMIUM AI-Generated Note Node - DYNAMIC SIZE
const CustomAINoteNode = ({ data }) => {
  return (
    <div className="relative group">
      {/* Magical AI glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 rounded-xl blur-xl opacity-30 group-hover:opacity-60 transition-opacity duration-500 animate-pulse-gentle"></div>
      
      <div className="relative px-5 py-4 rounded-xl shadow-xl border-2 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 border-purple-300 text-purple-900 w-auto hover:shadow-2xl hover:border-purple-500 hover:-translate-y-2 hover:scale-105 transition-all duration-400 backdrop-blur-sm" style={{ minWidth: '240px', maxWidth: '360px' }}>
        {/* AI badge with animation */}
        <div className="absolute -top-2 -left-2 px-2 py-0.5 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white text-[9px] font-black rounded-full shadow-lg flex items-center gap-1 animate-pulse-gentle">
          <Sparkles size={10} />
          AI
        </div>
        
        {/* DYNAMIC TEXT WITH WORD WRAP - More space for longer AI notes */}
        <div className="text-sm font-medium leading-relaxed break-words whitespace-normal">
          {data.label}
        </div>
        
        {/* Magical sparkle accent */}
        <div className="absolute top-2 right-2">
          <Zap size={12} className="text-purple-400 animate-pulse-gentle" />
        </div>
      </div>
    </div>
  );
};

const nodeTypes = {
  themeNode: CustomThemeNode,
  noteNode: CustomNoteNode,
  aiNoteNode: CustomAINoteNode,
};

const MindMap = React.forwardRef(({ themes, notes, insights }, ref) => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);

  // Expose replay function to parent
  React.useImperativeHandle(ref, () => ({
    replayAnimation: () => {
      setAnimationKey(prev => prev + 1);
    }
  }));

  // Physics-based animation with explosion effect
  useEffect(() => {
    if (!themes || themes.length === 0) return;

    setIsAnimating(true);

    // Center point for explosion
    const centerX = 600;
    const centerY = 400;
    
    // PHASE 1: Create nodes at center (explosion start point)
    const initialNodes = [];
    const finalNodes = [];
    const newEdges = [];
    
    // Layout parameters
    const themeRadius = 350;
    const noteRadius = 220;
    const angleStep = (2 * Math.PI) / themes.length;

    // Track all node IDs for explosion
    const explosionNodes = [];

    themes.forEach((theme, themeIndex) => {
      const angle = themeIndex * angleStep - Math.PI / 2;
      const finalThemeX = centerX + themeRadius * Math.cos(angle);
      const finalThemeY = centerY + themeRadius * Math.sin(angle);

      const noteCount = theme.notes ? theme.notes.length : 0;
      const themeId = `theme-${themeIndex}`;

      // Theme node - starts at center, moves to final position
      initialNodes.push({
        id: themeId,
        type: 'themeNode',
        position: { 
          x: centerX + (Math.random() - 0.5) * 100, 
          y: centerY + (Math.random() - 0.5) * 100 
        },
        data: { 
          label: theme.name,
          type: 'theme',
          insight: theme.insight,
          noteCount: noteCount
        },
        draggable: true,
        style: { opacity: 0 },
      });

      finalNodes.push({
        id: themeId,
        position: { x: finalThemeX - 130, y: finalThemeY - 75 },
      });

      explosionNodes.push(themeId);

      // Note nodes - user notes and AI notes
      if (theme.notes && theme.notes.length > 0) {
        const noteAngleSpread = Math.min(Math.PI * 0.7, theme.notes.length * 0.45);
        const startAngle = angle - noteAngleSpread / 2;
        
        theme.notes.forEach((note, noteIndex) => {
          const noteAngle = startAngle + (noteAngleSpread / (theme.notes.length - 1 || 1)) * noteIndex;
          const finalNoteX = finalThemeX + noteRadius * Math.cos(noteAngle);
          const finalNoteY = finalThemeY + noteRadius * Math.sin(noteAngle);

          // Random explosion direction
          const explosionAngle = Math.random() * 2 * Math.PI;
          const explosionDistance = 200 + Math.random() * 400;
          const explosionX = centerX + explosionDistance * Math.cos(explosionAngle);
          const explosionY = centerY + explosionDistance * Math.sin(explosionAngle);

          const noteId = `note-${themeIndex}-${noteIndex}`;
          const isAIGenerated = note.aiGenerated === true;
          
          // Start at center with random offset
          initialNodes.push({
            id: noteId,
            type: isAIGenerated ? 'aiNoteNode' : 'noteNode',
            position: { 
              x: centerX + (Math.random() - 0.5) * 50, 
              y: centerY + (Math.random() - 0.5) * 50 
            },
            data: { 
              label: note.text && note.text.length > 90 
                ? note.text.substring(0, 90) + '...' 
                : note.text || note,
              type: isAIGenerated ? 'ai-note' : 'note',
              explosionTarget: { x: explosionX, y: explosionY },
              finalTarget: { x: finalNoteX - 110, y: finalNoteY - 50 }
            },
            draggable: true,
            style: { opacity: 0 },
          });

          finalNodes.push({
            id: noteId,
            position: { x: finalNoteX - 110, y: finalNoteY - 50 },
          });

          explosionNodes.push(noteId);

          // Enhanced edges
          newEdges.push({
            id: `edge-${themeIndex}-${noteIndex}`,
            source: themeId,
            target: noteId,
            type: 'smoothstep',
            animated: isAIGenerated,
            style: { 
              stroke: isAIGenerated ? '#a855f7' : '#5f6b5f',
              strokeWidth: isAIGenerated ? 3 : 2.5,
              opacity: 0,
            },
            markerEnd: {
              type: MarkerType.ArrowClosed,
              color: isAIGenerated ? '#a855f7' : '#5f6b5f',
              width: 20,
              height: 20,
            },
          });
        });
      }
    });

    // Add insight connections
    if (insights && insights.length > 0) {
      insights.forEach((insight, insightIndex) => {
        if (insight.connectedThemes && insight.connectedThemes.length >= 2) {
          const theme1Index = themes.findIndex(t => t.name === insight.connectedThemes[0]);
          const theme2Index = themes.findIndex(t => t.name === insight.connectedThemes[1]);
          
          if (theme1Index !== -1 && theme2Index !== -1) {
            newEdges.push({
              id: `insight-edge-${insightIndex}`,
              source: `theme-${theme1Index}`,
              target: `theme-${theme2Index}`,
              type: 'straight',
              animated: true,
              style: { 
                stroke: '#fbbf24',
                strokeWidth: 5,
                strokeDasharray: '10 5',
                opacity: 0,
              },
              label: '✨ Insight',
              labelStyle: { 
                fontSize: 13,
                fontWeight: 'bold',
                fill: '#78350f',
                background: '#fef3c7',
                padding: '6px 12px',
                borderRadius: '8px',
              },
              labelBgStyle: {
                fill: '#fef3c7',
                fillOpacity: 0.95,
              },
              markerEnd: {
                type: MarkerType.ArrowClosed,
                color: '#fbbf24',
                width: 28,
                height: 28,
              },
            });
          }
        }
      });
    }

    setEdges(newEdges);
    setNodes(initialNodes);

    // PHASE 2: Fade in and explode outward (0-1000ms)
    setTimeout(() => {
      setNodes(nodes => nodes.map((node, index) => {
        const explosionData = node.data.explosionTarget;
        if (explosionData) {
          return {
            ...node,
            position: explosionData,
            style: { 
              opacity: 1,
              transition: 'all 1000ms cubic-bezier(0.34, 1.56, 0.64, 1)'
            },
          };
        }
        return {
          ...node,
          style: { 
            opacity: 1,
            transition: 'opacity 500ms ease-out'
          },
        };
      }));
    }, 100);

    // PHASE 3: Move to final positions with physics (1000-3000ms)
    setTimeout(() => {
      setNodes(nodes => nodes.map(node => {
        const finalPos = finalNodes.find(fn => fn.id === node.id);
        if (finalPos) {
          return {
            ...node,
            position: finalPos.position,
            style: { 
              opacity: 1,
              transition: 'all 2000ms cubic-bezier(0.16, 1, 0.3, 1)'
            },
          };
        }
        return node;
      }));

      // Fade in edges gradually
      setEdges(edges => edges.map((edge, index) => ({
        ...edge,
        style: {
          ...edge.style,
          opacity: 1,
          transition: `opacity 1000ms ease-out ${index * 100}ms`,
        },
      })));
    }, 1100);

    // PHASE 4: Animation complete
    setTimeout(() => {
      setIsAnimating(false);
      // Remove transition styles for smooth dragging
      setNodes(nodes => nodes.map(node => ({
        ...node,
        style: { opacity: 1 },
      })));
      setEdges(edges => edges.map(edge => ({
        ...edge,
        style: { ...edge.style, transition: undefined },
      })));
    }, 3200);

  }, [themes, notes, insights, setNodes, setEdges, animationKey]);

  if (!themes || themes.length === 0) {
    return (
      <div className="h-full min-h-[700px] flex items-center justify-center bg-gradient-to-br from-stone-900 via-stone-800 to-sage-900 rounded-2xl relative overflow-hidden">
        {/* Ambient particles */}
        <div className="absolute inset-0 opacity-20">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full animate-pulse-gentle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
              }}
            ></div>
          ))}
        </div>
        
        <div className="text-center space-y-6 p-8 relative z-10">
          <div className="relative">
            <div className="absolute inset-0 animate-ping">
              <Brain size={64} className="mx-auto text-sage-400 opacity-30" />
            </div>
            <Brain size={64} className="mx-auto text-sage-300 relative drop-shadow-2xl" />
          </div>
          <div className="space-y-2">
            <p className="text-stone-200 font-light text-xl max-w-md drop-shadow-lg">
              Your thoughts await visualization
            </p>
            <p className="text-stone-400 text-sm">
              Add 3+ notes and generate insights to begin
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full min-h-[700px] w-full rounded-2xl overflow-hidden shadow-2xl border-2 border-stone-300 bg-gradient-to-br from-stone-50 via-white to-stone-100 relative">
      {/* Premium animation overlay */}
      {isAnimating && (
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10 z-50 pointer-events-none backdrop-blur-[1px] animate-pulse-gentle"></div>
      )}
      
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{
          padding: 0.35,
          minZoom: 0.35,
          maxZoom: 0.85,
          duration: 800,
        }}
        minZoom={0.2}
        maxZoom={2.5}
        defaultViewport={{ x: 0, y: 0, zoom: 0.45 }}
        attributionPosition="bottom-left"
        proOptions={{ hideAttribution: true }}
      >
        {/* Premium background */}
        <Background 
          color="#d6d3d1" 
          gap={24} 
          size={1.5}
          variant="dots"
          className="opacity-40"
        />
        
        {/* Luxury controls */}
        <Controls 
          className="!bg-gradient-to-br !from-white/95 !to-stone-100/95 !backdrop-blur-md !shadow-2xl !border-2 !border-stone-300 !rounded-xl"
          showInteractive={false}
        />
        
        {/* Premium mini-map */}
        <MiniMap
          nodeColor={(node) => {
            if (node.type === 'themeNode') return '#5f6b5f';
            if (node.type === 'aiNoteNode') return '#a855f7';
            return '#ffffff';
          }}
          maskColor="rgba(0, 0, 0, 0.15)"
          className="!bg-gradient-to-br !from-white/95 !to-stone-100/95 !backdrop-blur-md !shadow-2xl !border-2 !border-stone-300 !rounded-xl"
        />

        {/* Luxury legend panel */}
        <Panel position="top-left" className="!bg-gradient-to-br !from-white/95 !to-stone-100/95 !backdrop-blur-md !px-5 !py-3 !shadow-2xl !border-2 !border-stone-300 !rounded-xl">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gradient-to-br from-sage-700 to-sage-900 shadow-lg"></div>
              <span className="text-xs font-bold text-stone-800">Themes</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-white border-2 border-stone-400 shadow-lg"></div>
              <span className="text-xs font-bold text-stone-800">Your Notes</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 shadow-lg"></div>
              <span className="text-xs font-bold text-purple-700">AI Notes</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-sm shadow-lg"></div>
              <span className="text-xs font-bold text-amber-700">Insights</span>
            </div>
          </div>
        </Panel>

        {/* Premium stats panel */}
        <Panel position="top-right" className="!bg-gradient-to-br !from-white/95 !to-stone-100/95 !backdrop-blur-md !px-5 !py-3 !shadow-2xl !border-2 !border-stone-300 !rounded-xl">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="p-1 rounded-lg bg-gradient-to-br from-sage-600 to-sage-800 shadow-lg">
                <Stars size={14} className="text-amber-300" />
              </div>
              <span className="text-sm font-black text-stone-800">
                {themes.length} {themes.length === 1 ? 'Theme' : 'Themes'}
              </span>
            </div>
            <div className="w-px h-4 bg-stone-300"></div>
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-amber-500" />
              <span className="text-sm font-black text-stone-800">
                {insights?.length || 0} {insights?.length === 1 ? 'Insight' : 'Insights'}
              </span>
            </div>
          </div>
        </Panel>

        {/* Animation status indicator */}
        {isAnimating && (
          <Panel position="bottom-center" className="!bg-gradient-to-r !from-purple-600 !via-pink-600 !to-blue-600 !text-white !px-6 !py-3 !shadow-2xl !border-2 !border-purple-400 !rounded-full animate-pulse-gentle">
            <div className="flex items-center gap-3">
              <Zap size={18} className="animate-pulse-gentle" />
              <span className="text-sm font-black">
                Discovering Connections...
              </span>
            </div>
          </Panel>
        )}
      </ReactFlow>
    </div>
  );
});

MindMap.displayName = 'MindMap';

export default MindMap;
