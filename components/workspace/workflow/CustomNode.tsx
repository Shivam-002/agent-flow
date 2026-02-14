import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeftRight, ArrowUpDown, Trash2 } from "lucide-react";
import { useState } from "react";
import { Handle, Position } from "reactflow";

export const CustomNode = ({ id, data, selected }: any) => {
  const [isHovered, setIsHovered] = useState(false);

  const portLayout = data.portLayout || "vertical";

  const targetPosition =
    portLayout === "vertical" ? Position.Top : Position.Left;
  const sourcePosition =
    portLayout === "vertical" ? Position.Bottom : Position.Right;

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute -top-12 left-1/2 -translate-x-1/2 flex gap-1 p-1 bg-zinc-900 border border-zinc-800 rounded-lg shadow-2xl z-50"
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                data.onSwitchPorts(id);
              }}
              title="Switch Port Position"
              className="p-1.5 hover:bg-zinc-800 text-zinc-400 hover:text-indigo-400 rounded-md transition-colors"
            >
              {portLayout === "vertical" ? (
                <ArrowLeftRight className="h-4 w-4" />
              ) : (
                <ArrowUpDown className="h-4 w-4" />
              )}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                data.onDelete(id);
              }}
              className="p-1.5 hover:bg-rose-500/20 text-zinc-400 hover:text-rose-500 rounded-md transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className={`px-4 py-3 rounded-xl border bg-zinc-900 shadow-xl min-w-48 transition-all ${
          selected
            ? "border-indigo-500 ring-2 ring-indigo-500/20"
            : "border-zinc-800"
        }`}
      >
        {/* Input Port */}
        {data.type !== "trigger" && (
          <Handle
            type="target"
            position={targetPosition}
            className="bg-indigo-500! w-2.5! h-2.5! border-2! border-zinc-900!"
          />
        )}

        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-zinc-800 text-indigo-400">
            {data.icon}
          </div>
          <div className="overflow-hidden text-left">
            <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-tighter">
              {data.type}
            </div>
            <div className="text-sm font-medium text-zinc-100 truncate">
              {data.label}
            </div>
          </div>
        </div>

        {/* Output Port */}
        <Handle
          type="source"
          position={sourcePosition}
          className="bg-indigo-500! w-2.5! h-2.5! border-2! border-zinc-900!"
        />
      </div>
    </div>
  );
};
