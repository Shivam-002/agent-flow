import { Code2, Cpu, MessageSquare, Variable, Zap } from "lucide-react";

export const getTimeAgo = (date: Date) => {
  const seconds = Math.floor(
    (new Date().getTime() - new Date(date).getTime()) / 1000,
  );
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  return `${Math.floor(minutes / 60)}h ago`;
};

export function getIcon(name: string | null) {
  const defaultIcon = <MessageSquare className="h-4 w-4" />;
  if (!name) return defaultIcon;
  switch (name) {
    case "Zap":
      return <Zap className="h-4 w-4" />;
    case "Cpu":
      return <Cpu className="h-4 w-4" />;
    case "Code2":
      return <Code2 className="h-4 w-4" />;
    case "Variable":
      return <Variable className="h-4 w-4" />;
    default:
      return defaultIcon;
  }
}
