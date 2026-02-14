"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import { useDeleteWorkflow, useUserWorkflow } from "@/hooks/use-workflow";
import { useUserWorkflowRun } from "@/hooks/use-workflow-run";
import { useWorkflowStore } from "@/store/workflowStore";
import { useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Clock,
  History,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { getTimeAgo } from "./utilts";
interface SidebarLeftProps {
  onWorkflowSelected: (id: string) => void;
  isNewWorkflowApplying: boolean;
}

export function SidebarLeft({
  onWorkflowSelected,
  isNewWorkflowApplying,
}: SidebarLeftProps) {
  const { name, description, setName, setDescription, workflowId } =
    useWorkflowStore((state) => ({
      name: state.name,
      description: state.description,
      setName: state.setName,
      setDescription: state.setDescription,
      workflowId: state.workflowId,
    }));

  const { userWorkflows } = useUserWorkflow();
  const { userWorkflowRuns } = useUserWorkflowRun();
  const { deleteWorkflow } = useDeleteWorkflow();

  const [workflowToDelete, setWorkflowToDelete] = useState<string | null>(null);
  const [pendingWorkflowId, setPendingWorkflowId] = useState<string | null>(
    null,
  );

  const queryClient = useQueryClient();

  useEffect(() => {
    if (!isNewWorkflowApplying) {
      setPendingWorkflowId(null);
    }
  }, [isNewWorkflowApplying]);

  const handleWorkflowClick = (id: string) => {
    if (id === workflowId) return;
    setPendingWorkflowId(id);
    onWorkflowSelected(id);
  };

  const handleDelete = async () => {
    if (workflowToDelete) {
      await deleteWorkflow.mutateAsync(workflowToDelete).then(() => {
        if (workflowToDelete === workflowId) {
          onWorkflowSelected(userWorkflows.data?.[0].id!);
        }
        setWorkflowToDelete(null);
        queryClient.invalidateQueries({ queryKey: ["workflow"] });
      });
    }
  };

  return (
    <>
      <motion.aside
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="w-72 border-r border-zinc-800 bg-zinc-900/50 backdrop-blur-xl flex flex-col z-20"
      >
        <div className="p-6 space-y-4 border-b border-zinc-800/50">
          <div className="space-y-1.5">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-transparent border-none text-lg font-bold focus:outline-none focus:ring-0 w-full placeholder:text-zinc-700"
              placeholder="Workflow Name"
            />
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-transparent border-none text-xs text-zinc-500 focus:outline-none focus:ring-0 w-full resize-none placeholder:text-zinc-700 leading-relaxed"
              placeholder="Add description..."
            />
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-4 space-y-6">
            <section>
              <div className="px-2 pb-4 flex items-center gap-2 text-zinc-500">
                <History className="h-3.5 w-3.5" />
                <h2 className="font-bold text-[10px] uppercase tracking-[0.2em]">
                  Recent Flows
                </h2>
              </div>
              <div className="space-y-1">
                {userWorkflows.isLoading ? (
                  <div className="flex justify-center py-4">
                    <Spinner />
                  </div>
                ) : (
                  userWorkflows.data?.map((flow: any) => {
                    const isActive = flow.id === workflowId;
                    const isPending =
                      flow.id === pendingWorkflowId && isNewWorkflowApplying;
                    const showAsActive =
                      isPending || (isActive && !pendingWorkflowId);

                    return (
                      <button
                        key={flow.id}
                        disabled={isNewWorkflowApplying}
                        onClick={() => handleWorkflowClick(flow.id)}
                        className={`
                        w-full flex items-center justify-between p-2.5 rounded-xl transition-all duration-200 group border cursor-pointer
                        ${
                          showAsActive
                            ? "bg-indigo-500/10 border-indigo-500/50 shadow-[0_0_15px_rgba(99,102,241,0.1)]"
                            : "bg-transparent border-transparent hover:bg-zinc-800/50 hover:border-zinc-700"
                        }
                        ${isNewWorkflowApplying && !isPending ? "opacity-50 cursor-not-allowed" : ""}
                      `}
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <div
                            onClick={(e) => {
                              e.stopPropagation();
                              setWorkflowToDelete(flow.id);
                            }}
                            className="p-1 rounded-md hover:bg-rose-500/20 text-zinc-600 hover:text-rose-500 transition-colors"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </div>

                          <div className="flex items-center gap-2 min-w-0">
                            {showAsActive && !isPending && (
                              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_#6366f1]" />
                            )}
                            <span
                              className={`text-sm font-medium truncate transition-colors
                              ${
                                showAsActive
                                  ? "text-indigo-400"
                                  : "text-zinc-400 group-hover:text-zinc-100"
                              }
                            `}
                            >
                              {flow.name || "Untitled Flow"}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {isPending ? (
                            <Spinner className="h-3 w-3" />
                          ) : (
                            <ChevronRight
                              className={`h-4 w-4 transition-transform duration-200 
                              ${
                                showAsActive
                                  ? "text-indigo-400 translate-x-0.5"
                                  : "text-zinc-600 group-hover:text-zinc-400"
                              }
                            `}
                            />
                          )}
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </section>

            <Separator className="bg-zinc-800/50" />

            <section>
              <div className="px-2 pb-4 flex items-center gap-2 text-zinc-500">
                <Clock className="h-3.5 w-3.5" />
                <h2 className="font-bold text-[10px] uppercase tracking-[0.2em]">
                  History
                </h2>
              </div>
              <div className="space-y-3 px-2">
                {userWorkflowRuns.isLoading ? (
                  <div className="flex justify-center py-4">
                    <Spinner />
                  </div>
                ) : userWorkflowRuns.data?.length ? (
                  userWorkflowRuns.data.slice(0, 6).map((run: any) => (
                    <div
                      key={run.id}
                      className="p-3 rounded-xl bg-zinc-950/40 border border-zinc-800/50 hover:border-zinc-700 transition-colors group"
                    >
                      <div className="flex justify-between items-center mb-2">
                        <Badge
                          variant="outline"
                          className={`text-[9px] px-2 py-0 h-4 uppercase font-bold border-none ${
                            run.status === "COMPLETED"
                              ? "bg-emerald-500/10 text-emerald-500"
                              : run.status === "FAILED"
                                ? "bg-rose-500/10 text-rose-500"
                                : "bg-amber-500/10 text-amber-500"
                          }`}
                        >
                          {run.status === "COMPLETED" ? (
                            <CheckCircle2 className="h-2 w-2 mr-1" />
                          ) : run.status === "FAILED" ? (
                            <AlertCircle className="h-2 w-2 mr-1" />
                          ) : (
                            <Clock className="h-2 w-2 mr-1" />
                          )}
                          {run.status}
                        </Badge>
                        <span className="text-[10px] text-zinc-600 font-medium">
                          {getTimeAgo(run.startedAt)}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-400 font-mono truncate">
                        ID: {run.id.split("-")[0]}...
                      </p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-6 border border-dashed border-zinc-800 rounded-xl">
                    <p className="text-[11px] text-zinc-600 italic">
                      No executions yet
                    </p>
                  </div>
                )}
              </div>
            </section>
          </div>
        </ScrollArea>
      </motion.aside>

      <Dialog
        open={!!workflowToDelete}
        onOpenChange={() => setWorkflowToDelete(null)}
      >
        <DialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100">
          <DialogHeader>
            <DialogTitle>Delete Workflow</DialogTitle>
            <DialogDescription className="text-zinc-400">
              Are you sure you want to delete this workflow? This action cannot
              be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              variant="ghost"
              onClick={() => setWorkflowToDelete(null)}
              className="text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleteWorkflow.isPending}
              className="bg-rose-600 hover:bg-rose-700"
            >
              {deleteWorkflow.isPending ? (
                <Spinner className="h-4 w-4 mr-2" />
              ) : null}
              Delete Workflow
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
