"use client";

/* Mobil bo'sh ekran (Bugun, Maqsad): teskari rangli bitta katta karta. */

import { Plus } from "lucide-react";

export function EmptyHero({ kicker, title, action, onAction }: { kicker: string; title: string; action: string; onAction: () => void }) {
  return (
    <div className="flex min-h-[236px] flex-col rounded-[26px] bg-foreground p-5 text-background">
      <p className="text-[13.5px] font-medium opacity-60">{kicker}</p>
      <p className="mt-auto max-w-[270px] pt-6 text-[29px] font-bold leading-[1.12] tracking-[-0.035em]">{title}</p>
      <button type="button" onClick={onAction} className="mt-5 flex h-12 items-center gap-2 self-end rounded-full bg-background pl-4 pr-5 text-[15px] font-semibold text-foreground transition-transform active:scale-[0.97]">
        <Plus className="size-[18px]" strokeWidth={2.4} />{action}
      </button>
    </div>
  );
}
