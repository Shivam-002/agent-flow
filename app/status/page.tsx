"use client";

import { Button } from "@/components/ui/button";
import { useSystemStatus } from "@/hooks/use-status";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  Globe,
  RefreshCw,
  XCircle,
  Loader2,
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4 },
};

export default function StatusPage() {
  const { data, isLoading, refetch, isFetching } = useSystemStatus();
  const systems = [
    {
      name: "API Backend",
      isOperational: data?.backend === "operational",
      icon: <Globe className="h-5 w-5" />,
    },
    {
      name: "Sequel Database",
      isOperational: data?.database === "operational",
      icon: <Database className="h-5 w-5" />,
    },
    {
      name: "LLM Gateway",
      isOperational: data?.llm === "operational",
      icon: <Cpu className="h-5 w-5" />,
    },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <Loader2 className="h-8 w-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-indigo-500/30">
      {/* Background Glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-96 bg-indigo-600/5 blur-[120px] pointer-events-none" />

      <main className="max-w-4xl mx-auto px-6 pt-32 pb-20 relative z-10">
        {/* Header */}
        <motion.div
          {...fadeInUp}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <span className="text-sm font-medium text-zinc-500 uppercase tracking-widest italic">
                Live Status
              </span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight bg-linear-to-b from-white to-zinc-500 bg-clip-text text-transparent">
              System Health
            </h1>
          </div>
          <Button
            variant="outline"
            onClick={() => refetch()}
            disabled={isFetching}
            className="w-fit border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 gap-2 rounded-xl transition-all"
          >
            <RefreshCw
              className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`}
            />
            {isFetching ? "Updating..." : "Check for updates"}
          </Button>
        </motion.div>

        {/* Systems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {systems.map((system, i) => (
            <motion.div
              key={system.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className={`p-8 rounded-2xl border transition-all duration-500 ${
                system.isOperational
                  ? "border-zinc-800 bg-zinc-900/20 shadow-sm"
                  : "border-red-900/50 bg-red-950/10 shadow-[0_0_20px_rgba(239,68,68,0.1)]"
              }`}
            >
              <div
                className={`h-12 w-12 rounded-xl flex items-center justify-center mb-6 transition-colors duration-500 ${
                  system.isOperational
                    ? "bg-zinc-900 text-indigo-400 border border-zinc-800"
                    : "bg-red-500/10 text-red-500 border border-red-500/20"
                }`}
              >
                {system.icon}
              </div>

              <h3 className="text-lg font-semibold text-zinc-200 mb-4">
                {system.name}
              </h3>

              <div className="flex items-center gap-2">
                {system.isOperational ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    <span className="text-sm font-medium text-emerald-500">
                      Operational
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 text-red-500" />
                    <span className="text-sm font-medium text-red-500">
                      Down
                    </span>
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Incident History - Coming Soon Section */}
        <motion.div
          {...fadeInUp}
          transition={{ delay: 0.4 }}
          className="relative overflow-hidden rounded-3xl border border-zinc-900 bg-zinc-900/10 p-12 text-center"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.03),transparent)]" />

          <Clock className="h-8 w-8 text-zinc-700 mx-auto mb-4" />
          <h3 className="text-zinc-400 font-semibold mb-2">Incident History</h3>
          <p className="text-zinc-600 text-sm max-w-xs mx-auto">
            Detailed logs of past system performance and maintenance are coming
            soon.
          </p>

          <div className="mt-8 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-950 text-[10px] text-zinc-600 font-bold uppercase tracking-widest">
            In Development
          </div>
        </motion.div>
      </main>
    </div>
  );
}
