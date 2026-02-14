"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Cpu,
  Database,
  Layers,
  Mail,
  MessageSquare,
  MousePointer2,
  Network,
  Play,
  Plus,
  Settings2,
  Terminal,
  Zap,
} from "lucide-react";
import Link from "next/link";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-indigo-500/30 overflow-x-hidden">
      {/* --- Navigation --- */}
      <nav className="fixed top-0 w-full z-50 border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
            <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-[0_0_15px_rgba(79,70,229,0.4)]">
              <Network className="h-5 w-5 text-white" />
            </div>
            <span>agent-flow</span>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button
                variant="ghost"
                className="text-zinc-400 hover:text-white hover:bg-transparent"
              >
                Sign In
              </Button>
            </Link>
            <Link href="/signup">
              <Button className="bg-indigo-500 hover:bg-indigo-600 text-white border-none shadow-lg shadow-indigo-500/20">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <section className="relative pt-32 pb-10 lg:pt-48 lg:pb-20 px-6 text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-125 bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 text-zinc-400 text-xs font-medium mb-6"
          >
            <span className="flex h-2 w-2 rounded-full bg-indigo-500" />
            Next-Gen Agentic Orchestration
          </motion.div>

          <motion.h1
            {...fadeInUp}
            className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 bg-linear-to-b from-white to-zinc-500 bg-clip-text text-transparent"
          >
            Orchestrate AI Agents <br />
            with visual precision.
          </motion.h1>

          <motion.p
            {...fadeInUp}
            transition={{ delay: 0.1 }}
            className="text-lg lg:text-xl text-zinc-400 max-w-2xl mx-auto mb-10"
          >
            Build, deploy, and scale complex agentic workflows. Connect LLMs to
            your data and tools in a high-performance visual canvas.
          </motion.p>

          <motion.div
            {...fadeInUp}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-center gap-4"
          >
            <Link href="/signup">
              <Button
                size="lg"
                className="h-12 px-8 bg-white text-black hover:bg-zinc-200 font-bold text-base transition-all transform hover:scale-105"
              >
                Start Building Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* --- Visual Canvas Preview --- */}
      <section className="px-6 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto relative"
        >
          <div className="relative rounded-2xl border border-zinc-800 bg-zinc-900/40 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col md:flex-row h-150">
            {/* Main Canvas Area */}
            <div className="flex-1 bg-[radial-gradient(#27272a_1px,transparent_1px)] bg-size-[32px_32px] relative overflow-hidden">
              {/* Connection Lines (Static SVG representation) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <path
                  d="M 180 200 L 340 200"
                  stroke="#3f3f46"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M 540 200 L 680 200"
                  stroke="#3f3f46"
                  strokeWidth="2"
                  fill="none"
                />
              </svg>

              {/* Node 1: Input */}
              <motion.div className="absolute top-40 left-10 w-36 p-3 rounded-xl bg-zinc-950 border border-zinc-800 shadow-xl">
                <div className="flex items-center gap-2 mb-2 text-indigo-400">
                  <Play className="h-3 w-3 fill-current" />
                  <span className="text-[10px] font-bold uppercase tracking-tighter">
                    Trigger
                  </span>
                </div>
                <div className="text-xs font-medium">HTTP Request</div>
                <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 h-3 w-3 rounded-full bg-zinc-800 border-2 border-zinc-950" />
              </motion.div>

              {/* Node 2: AI Agent (LLM) */}
              <motion.div className="absolute top-33.75 left-85 w-52 p-4 rounded-xl bg-zinc-950 border border-indigo-500/50 shadow-2xl shadow-indigo-500/10">
                <div className="flex items-center gap-2 mb-3 text-purple-400">
                  <Bot className="h-4 w-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">
                    AI Agent
                  </span>
                </div>
                <div className="text-sm font-semibold mb-1 italic">
                  GPT-4o Reasoning
                </div>
                <div className="text-[10px] text-zinc-500 font-mono space-y-1">
                  <div className="flex justify-between">
                    <span>temp:</span>
                    <span>0.7</span>
                  </div>
                  <div className="flex justify-between">
                    <span>tokens:</span>
                    <span>2048</span>
                  </div>
                </div>
                <div className="absolute top-1/2 -left-1.5 -translate-y-1/2 h-3 w-3 rounded-full bg-indigo-500 border-2 border-zinc-950" />
                <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 h-3 w-3 rounded-full bg-purple-500 border-2 border-zinc-950" />
              </motion.div>

              {/* Node 3: Output */}
              <motion.div className="absolute top-41.25 left-170 w-40 p-3 rounded-xl bg-zinc-950 border border-zinc-800 shadow-xl">
                <div className="flex items-center gap-2 mb-2 text-emerald-400">
                  <ArrowUpRight className="h-3 w-3" />
                  <span className="text-[10px] font-bold uppercase tracking-tighter">
                    Response
                  </span>
                </div>
                <div className="text-xs font-medium">JSON Payload</div>
                <div className="absolute top-1/2 -left-1.5 -translate-y-1/2 h-3 w-3 rounded-full bg-zinc-800 border-2 border-zinc-950" />
              </motion.div>

              {/* Animated Cursor */}
              <motion.div
                animate={{ x: [200, 500, 400], y: [300, 150, 250] }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute z-20 pointer-events-none opacity-50"
              >
                <MousePointer2 className="h-5 w-5 text-white fill-black" />
              </motion.div>
            </div>

            {/* Right Sidebar: Node Palette */}
            <div className="w-full md:w-64 bg-zinc-900 border-l border-zinc-800 p-4 flex flex-col gap-4">
              <div className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2 mb-2">
                <Settings2 className="h-3 w-3" /> Node Palette
              </div>

              <div className="space-y-3">
                {/* Node Item 1 */}
                <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center gap-3 cursor-grab hover:border-zinc-700 transition-colors group">
                  <div className="h-8 w-8 rounded-md bg-indigo-500/10 flex items-center justify-center text-indigo-500">
                    <Database className="h-4 w-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-medium">PostgreSQL</span>
                    <span className="text-[9px] text-zinc-500 tracking-tight">
                      Database Query
                    </span>
                  </div>
                  <Plus className="ml-auto h-3 w-3 text-zinc-700 group-hover:text-zinc-400" />
                </div>

                {/* Node Item 2 */}
                <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center gap-3 cursor-grab hover:border-zinc-700 transition-colors group">
                  <div className="h-8 w-8 rounded-md bg-purple-500/10 flex items-center justify-center text-purple-500">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-medium">Claude 3.5</span>
                    <span className="text-[9px] text-zinc-500 tracking-tight">
                      Anthropic LLM
                    </span>
                  </div>
                  <Plus className="ml-auto h-3 w-3 text-zinc-700 group-hover:text-zinc-400" />
                </div>

                {/* Node Item 3 */}
                <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center gap-3 cursor-grab hover:border-zinc-700 transition-colors group">
                  <div className="h-8 w-8 rounded-md bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-medium">SendGrid</span>
                    <span className="text-[9px] text-zinc-500 tracking-tight">
                      Email Service
                    </span>
                  </div>
                  <Plus className="ml-auto h-3 w-3 text-zinc-700 group-hover:text-zinc-400" />
                </div>

                {/* Node Item 4 */}
                <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center gap-3 cursor-grab hover:border-zinc-700 transition-colors group">
                  <div className="h-8 w-8 rounded-md bg-orange-500/10 flex items-center justify-center text-orange-500">
                    <Terminal className="h-4 w-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-medium">Code Script</span>
                    <span className="text-[9px] text-zinc-500 tracking-tight">
                      Custom JS/Python
                    </span>
                  </div>
                  <Plus className="ml-auto h-3 w-3 text-zinc-700 group-hover:text-zinc-400" />
                </div>
              </div>

              <div className="mt-auto pt-4 border-t border-zinc-800">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-xs text-zinc-500 hover:text-zinc-600 hover:bg-zinc-900 h-8 cursor-pointer"
                >
                  <Plus className="mr-2 h-3 w-3" /> Install Integrations
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* --- Features Grid --- */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-t border-zinc-900">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <div className="h-10 w-10 rounded-lg bg-zinc-900 flex items-center justify-center text-indigo-400 border border-zinc-800">
              <Zap className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold">Event-Driven Engine</h3>
            <p className="text-zinc-400 leading-relaxed text-sm">
              Triggers that react to your stack in real-time. Execute workflows
              based on webhooks, schedules, or database changes.
            </p>
          </div>
          <div className="space-y-4">
            <div className="h-10 w-10 rounded-lg bg-zinc-900 flex items-center justify-center text-purple-400 border border-zinc-800">
              <Cpu className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold">Agentic Reasoning</h3>
            <p className="text-zinc-400 leading-relaxed text-sm">
              Don't just chain prompts. Build agents that use tools, maintain
              state, and handle multi-step logical branching.
            </p>
          </div>
          <div className="space-y-4">
            <div className="h-10 w-10 rounded-lg bg-zinc-900 flex items-center justify-center text-emerald-400 border border-zinc-800">
              <Layers className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold">Zero-Config Scaling</h3>
            <p className="text-zinc-400 leading-relaxed text-sm">
              From local prototype to production scale. We handle the
              infrastructure so you can focus on your automation logic.
            </p>
          </div>
        </div>
      </section>

      {/* --- Final CTA --- */}
      <section className="px-6 py-32 bg-zinc-950">
        <div className="max-w-4xl mx-auto rounded-3xl p-8 lg:p-16 border border-zinc-800 bg-linear-to-b from-zinc-900/50 to-transparent text-center relative overflow-hidden">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            Build your first agent.
          </h2>
          <p className="text-zinc-400 text-lg mb-10 max-w-xl mx-auto">
            Experience the most fluid way to build agentic automations. No
            credit card required to start.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button
                size="lg"
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold h-14 px-10 shadow-xl shadow-indigo-600/20"
              >
                Launch Agent-Flow
              </Button>
            </Link>
          </div>
          <div className="mt-10 flex items-center justify-center gap-6 text-[10px] text-zinc-500 uppercase tracking-widest font-semibold">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3 w-3 text-indigo-500" /> Enterprise
              Ready
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3 w-3 text-indigo-500" /> HIPAA
              Compliant
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3 w-3 text-indigo-500" /> SOC2 Type II
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="border-t border-zinc-900 py-12 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 font-bold text-lg">
            <Network className="h-5 w-5 text-indigo-500" />
            <span>agent-flow</span>
          </div>
          <p className="text-zinc-500 text-xs">
            © 2026 Agent Flow Inc. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs font-medium text-zinc-500">
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
