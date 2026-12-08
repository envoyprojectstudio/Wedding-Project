"use client";

import { cn } from "../../lib/utils";

export function WaxSeal({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex aspect-square w-[88px] items-center justify-center md:w-24 bg-transparent",
        className,
      )}
      style={{
        filter:
          "drop-shadow(0 3px 5px rgba(20, 15, 8, 0.35)) drop-shadow(0 8px 16px rgba(20, 15, 8, 0.25))",
      }}
    >
      <img
        src="/assests/wax-seal-ganesh.png"
        alt=""
        className="h-full w-full object-contain select-none pointer-events-none"
        draggable={false}
      />
    </div>
  );
}