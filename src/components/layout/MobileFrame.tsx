import { ReactNode } from "react";

interface MobileFrameProps {
  children: ReactNode;
}

/**
 * Locks the app into a portrait 390-ish width frame. On desktop it shows the
 * frame centered; on mobile it fills the screen.
 */
export default function MobileFrame({ children }: MobileFrameProps) {
  return (
    <div className="min-h-full w-full flex items-center justify-center">
      <div
        className="relative w-full max-w-[420px] min-h-[100vh] sm:min-h-[844px] sm:my-4 sm:rounded-[36px] sm:border sm:border-slate-700 sm:shadow-2xl bg-arena-bg/95 overflow-hidden flex flex-col"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(124,58,237,0.08) 0%, rgba(0,0,0,0.0) 30%, rgba(0,0,0,0.0) 70%, rgba(15,23,42,0.4) 100%)",
        }}
      >
        {children}
      </div>
    </div>
  );
}
