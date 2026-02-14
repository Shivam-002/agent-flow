import React from "react";
import { BlockProvider } from "../provider/block-provider";

export default function WorkflowLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <BlockProvider>
      <div className="flex h-screen w-full bg-zinc-950 text-zinc-200 overflow-hidden">
        {/* Background Glows to match Login Page */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-5%] w-[30%] h-[30%] rounded-full bg-indigo-500/5 blur-[100px]" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[30%] h-[30%] rounded-full bg-purple-500/5 blur-[100px]" />
        </div>
        <main className="relative z-10 flex w-full h-full">{children}</main>
      </div>
    </BlockProvider>
  );
}
