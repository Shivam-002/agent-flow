import React from "react";

interface BlockItemProps {
  icon: React.ReactNode;
  title: string;
  desc: string | null;
  onDragStart: (event: React.DragEvent) => void;
}

export function BlockItem({ icon, title, desc, onDragStart }: BlockItemProps) {
  return (
    <div
      draggable
      onDragStart={onDragStart}
      className="p-3 rounded-xl border border-zinc-800 bg-zinc-900/30 hover:bg-zinc-800/40 hover:border-indigo-500/30 transition-all cursor-grab active:cursor-grabbing group"
    >
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-zinc-800/80 text-zinc-400 group-hover:text-indigo-400 transition-colors">
          {icon}
        </div>
        <div className="overflow-hidden">
          <h4 className="text-xs font-semibold text-zinc-300 group-hover:text-zinc-100">
            {title}
          </h4>
          <p className="text-[10px] text-zinc-600 truncate">{desc}</p>
        </div>
      </div>
    </div>
  );
}
