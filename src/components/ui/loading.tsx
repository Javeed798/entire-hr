import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoadingProps {
  text?: string;
  fullScreen?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Loading({ 
  text = "Loading...", 
  fullScreen = false, 
  size = "md",
  className
}: LoadingProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-6 h-6", 
    lg: "w-8 h-8"
  };

  const content = (
    <div className={cn("flex items-center justify-center space-x-2", className)}>
      <Loader2 className={cn(sizeClasses[size], "animate-spin")} />
      <span className="text-sm text-muted-foreground">{text}</span>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="bg-card p-6 rounded-lg shadow-lg">
          {content}
        </div>
      </div>
    );
  }

  return content;
}
