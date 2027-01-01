"use client";

/* Mobil bo'sh ekran (Bugun, Maqsad): teskari rangli bitta katta karta va
   ostida bosilsa qo'shish oynasiga tayyor holda tushadigan namunalar. */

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

export function IdeaRows<T extends { title: string; note?: string }>({ label, ideas, onPick }: { label: string; ideas: T[]; onPick: (idea: T) => void }) {
  return (
    <div className="px-1">
      <p className="mb-1 mt-6 text-[13.5px] font-semibold text-muted">{label}</p>
      <div className="divide-y divide-border">
        {ideas.map((x) => (
          <button key={x.title} type="button" onClick={() => onPick(x)} className="flex min-h-[58px] w-full items-center gap-3 text-left">
            <span className="min-w-0 flex-1 truncate text-[16px] font-medium">{x.title}</span>
            {x.note && <span className="shrink-0 text-[13.5px] text-faint">{x.note}</span>}
            <Plus className="size-[18px] shrink-0 text-muted" />
          </button>
        ))}
      </div>
    </div>
  );
}
