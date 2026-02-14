import { useBlockContext } from "@/app/provider/block-provider";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import { AnimatePresence, motion } from "framer-motion";
import { LayoutGrid, MousePointer2, Play, Save, Settings2 } from "lucide-react";
import { Node } from "reactflow";
import { BlockItem } from "./BlockItem";
import { getIcon } from "./utilts";

export interface SidebarRightProps {
  onDragStart: (event: any, id: any) => void;
  saving: boolean;
  onSave: () => void;
  isDirty: boolean;
  selectedNode: Node<any, string | undefined> | undefined;
  onUpdateNode: (id: string, newData: any) => void;
  onWorkflowRun: () => void;
}

export function SidebarRight({
  onDragStart,
  saving,
  onSave,
  isDirty,
  selectedNode,
  onUpdateNode,
  onWorkflowRun,
}: SidebarRightProps) {
  const { allBlocks, isPending: isAllBlocksPending } = useBlockContext();
  if (isAllBlocksPending) {
    return (
      <aside className="w-80 border-l border-zinc-800 bg-zinc-900/50 backdrop-blur-xl flex items-center justify-center z-20">
        <Spinner />
      </aside>
    );
  }

  const triggerBlocks =
    allBlocks?.filter((b: any) => b.type === "trigger") || [];
  const logicBlocks = allBlocks?.filter((b: any) => b.type !== "trigger") || [];

  return (
    <motion.aside
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-80 border-l border-zinc-800 bg-zinc-900/50 backdrop-blur-xl flex flex-col z-20"
    >
      <div className="p-6 border-b border-zinc-800/50 space-y-3">
        <Button
          onClick={onSave}
          disabled={!isDirty || saving}
          variant="outline"
          className={`w-full h-11 border-zinc-800 font-semibold transition-all ${
            isDirty
              ? "bg-zinc-800 text-white hover:bg-zinc-700 border-zinc-700"
              : "bg-transparent text-zinc-600 cursor-not-allowed"
          }`}
        >
          {saving ? <Spinner /> : <Save className="mr-2 h-4 w-4" />}
          {saving ? "Saving" : isDirty ? "Save Changes" : "Upto Date"}
        </Button>
        <Button
          onClick={onWorkflowRun}
          className="w-full h-11 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-xl shadow-indigo-500/10 transition-all active:scale-[0.98]"
        >
          <Play className="mr-2 h-4 w-4 fill-current" />
          Run Workflow
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-6 space-y-8">
          {/* Triggers */}
          <section>
            <div className="flex items-center gap-2 mb-5 text-zinc-500">
              <MousePointer2 className="h-4 w-4" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                Triggers
              </span>
            </div>
            <div className="grid gap-2.5">
              {triggerBlocks.map((block) => {
                return (
                  <BlockItem
                    key={block.id}
                    icon={getIcon(block.iconName)}
                    title={block.name}
                    desc={block.description}
                    onDragStart={(e: any) => onDragStart(e, block.id)}
                  />
                );
              })}
            </div>
          </section>

          {/* Blocks */}
          <section>
            <div className="flex items-center gap-2 mb-5 text-zinc-500">
              <LayoutGrid className="h-4 w-4" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                Logic Blocks
              </span>
            </div>
            <div className="grid gap-2.5">
              {logicBlocks.map((block: any) => {
                return (
                  <BlockItem
                    key={block.id}
                    icon={getIcon(block.iconName)}
                    title={block.name}
                    desc={block.description}
                    onDragStart={(e: any) => onDragStart(e, block.id)}
                  />
                );
              })}
            </div>
          </section>

          <AnimatePresence mode="wait">
            {selectedNode ? (
              <motion.section
                key={selectedNode.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                <Separator className="bg-zinc-800/50 mb-8" />
                <div className="flex items-center gap-2 mb-5 text-indigo-400">
                  <Settings2 className="h-4 w-4" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                    Properties
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-zinc-500 uppercase">
                      Label
                    </label>
                    <input
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      value={selectedNode.data.label}
                      onChange={(e) =>
                        onUpdateNode(selectedNode.id, { label: e.target.value })
                      }
                    />
                  </div>

                  {selectedNode.data.type === "trigger" && (
                    <div className="space-y-2 pt-2">
                      <label className="text-[10px] font-bold text-zinc-500 uppercase">
                        Initial Text
                      </label>
                      <textarea
                        rows={5}
                        placeholder="Enter text to process..."
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none"
                        value={selectedNode.data.settings?.initialValue || ""}
                        onChange={(e) =>
                          onUpdateNode(selectedNode.id, {
                            settings: {
                              ...selectedNode.data.settings,
                              initialValue: e.target.value,
                            },
                          })
                        }
                      />
                    </div>
                  )}

                  {selectedNode.data.type === "agent" && (
                    <div className="space-y-4 pt-2">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase">
                          System Prompt
                        </label>
                        <textarea
                          rows={4}
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none"
                          value={selectedNode.data.settings?.prompt || ""}
                          onChange={(e) =>
                            onUpdateNode(selectedNode.id, {
                              settings: {
                                ...selectedNode.data.settings,
                                prompt: e.target.value,
                              },
                            })
                          }
                        />
                      </div>
                    </div>
                  )}

                  {selectedNode.data.type === "script" && (
                    <div className="space-y-2 pt-2">
                      <label className="text-[10px] font-bold text-zinc-500 uppercase">
                        Javascript Code
                      </label>
                      <textarea
                        rows={6}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-mono text-emerald-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none"
                        value={selectedNode.data.settings?.code || ""}
                        onChange={(e) =>
                          onUpdateNode(selectedNode.id, {
                            settings: {
                              ...selectedNode.data.settings,
                              code: e.target.value,
                            },
                          })
                        }
                      />
                    </div>
                  )}
                </div>
              </motion.section>
            ) : (
              <div className="text-center py-12 border border-dashed border-zinc-800 rounded-xl opacity-50">
                <p className="text-[11px] text-zinc-600">
                  Select a block to configure
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </ScrollArea>
    </motion.aside>
  );
}
