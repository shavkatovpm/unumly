"use client";

/* Oy statistikasi: Kirim va Chiqim halqalari bitta kartada yonma-yon.
   MonthRings (mobil) — bosilganining kategoriyalari ostida;
   MonthRingsWide (desktop) — ikkala ro'yxat ham ochiq, har biri o'z halqasi ostida.
   Kategoriya tanlansa o'sha bo'lak ajraladi, summasi halqa ichida chiqadi. */

import { createElement, useMemo, useState } from "react";
import { ChevronRight, Tag } from "lucide-react";
import { financeIcon } from "@/lib/finance-icons";
import { dateKey, formatSom, monthKey, shiftMonth } from "@/lib/money";
import type { CategoryColor, FinanceCategory, Transaction, TransactionType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useMoliya } from "./context";
import { MONTHS, short } from "./shared";

/** Kategoriya ranglarining tiniqroq ko'rinishi: tusi o'sha, to'yinganligi yuqori. */
const VIVID: Record<CategoryColor, string> = {
  white: "var(--foreground)", gray: "#8a8a8a", olive: "#98a423", emerald: "#0fae7c", teal: "#0aa8b5", indigo: "#4f74ff",
  pink: "#e64aa6", slate: "#6a7bd6", stone: "#b39274", mocha: "#a8704a", red: "#ee3b46", orange: "#ee5f12", amber: "#e6a600",
  lime: "#62b81f", cyan: "#12aed0", blue: "#1f86f5", violet: "#9257f5", magenta: "#d63bd0",
};

type Slice = { id: string; label: string; value: number; color: string; ink: string; icon?: string };
type Side = { type: TransactionType; label: string; total: number; change: string; slices: Slice[] };

/** Halqada ko'pi bilan shuncha bo'lak; qolgani "Boshqalar"ga yig'iladi. */
const MAX_SLICES = 6;
const INK = "#101010"; // rangli doira ustidagi belgi

/** "Dekabrdan 9% kam" / "Dekabrdan 3 barobar ko'p". 10 barobardan oshsa (oy boshi) taqqoslash ma'nosiz. */
function changeText(now: number, before: number, prevName: string) {
  if (!before || !now) return "";
  const k = now / before;
  if (k >= 10) return "";
  if (k >= 2.5) return `${prevName}dan ${Math.round(k)} barobar ko'p`;
  const p = Math.round((k - 1) * 100);
  return p === 0 ? `${prevName}dagidek` : `${prevName}dan ${Math.abs(p)}% ${p > 0 ? "ko'p" : "kam"}`;
}

function useSides(transactions: Transaction[], catMap: Map<string, FinanceCategory>, month: string): Side[] {
  return useMemo(() => {
    const prev = shiftMonth(month, -1);
    const prevName = MONTHS[Number(prev.slice(5)) - 1];
    // Joriy oy tugamagan — ikkala oyning ham faqat shu kunigacha bo'lgan qismi solishtiriladi.
    const upTo = month === monthKey() ? Number(dateKey().slice(8)) : 31;
    return ([["INCOME", "Kirim"], ["EXPENSE", "Chiqim"]] as const).map(([type, label]) => {
      const by = new Map<string, number>();
      let total = 0;
      let now = 0;
      let before = 0;
      for (const t of transactions) {
        if (t.type !== type) continue;
        const inRange = Number(t.date.slice(8)) <= upTo;
        if (t.date.startsWith(month)) {
          total += t.amount;
          if (inRange) now += t.amount;
          by.set(t.categoryId ?? "none", (by.get(t.categoryId ?? "none") ?? 0) + t.amount);
        } else if (t.date.startsWith(prev) && inRange) before += t.amount;
      }
      const all: Slice[] = [...by].sort((a, b) => b[1] - a[1]).map(([id, value]) => {
        const c = catMap.get(id);
        return { id, value, label: c?.label ?? "Kategoriyasiz", color: VIVID[c?.color ?? "gray"], ink: c?.color === "white" ? "var(--background)" : INK, icon: c?.icon };
      });
      const slices = all.length <= MAX_SLICES ? all : [
        ...all.slice(0, MAX_SLICES - 1),
        { id: "rest", label: "Boshqalar", value: all.slice(MAX_SLICES - 1).reduce((s, x) => s + x.value, 0), color: VIVID.gray, ink: INK },
      ];
      return { type, label, total, change: changeText(now, before, prevName), slices };
    });
  }, [transactions, catMap, month]);
}

/* ─── Halqa ─── 100×100 fazoda chiziladi, o'lchamni CSS beradi */

const STROKE = 11;
const GAP = 2;
const R = (100 - STROKE) / 2;
const LEN = 2 * Math.PI * R;

function Ring({ side, active, onPick, className }: { side: Side; active: Slice | null; onPick?: (id: string) => void; className: string }) {
  const { slices } = side;
  const many = slices.length > 1;
  const cap = many ? STROKE : 0;
  const gap = many ? GAP : 0;
  // Uchi yumaloq bo'lak kamida o'z qalinligicha joy oladi — mayda ulush ham ko'rinadi.
  const min = many ? cap + gap + 0.1 : 0;
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  const raw = slices.map((x) => Math.max(min, (x.value / total) * LEN));
  const scale = LEN / (raw.reduce((a, b) => a + b, 0) || 1);
  const parts = raw.map((v) => v * scale);
  return (
    <span className={cn("relative block aspect-square w-full", className)}>
      <svg viewBox="0 0 100 100" className="block size-full" aria-hidden>
        {slices.length === 0 && <circle cx="50" cy="50" r={R} fill="none" stroke="var(--subtle)" strokeWidth={STROKE} />}
        {slices.map((x, i) => (
          <circle
            key={x.id}
            cx="50" cy="50" r={R} fill="none"
            transform="rotate(-90 50 50)"
            stroke={x.color}
            strokeWidth={STROKE}
            strokeLinecap={many ? "round" : "butt"}
            strokeDasharray={`${Math.max(0.01, parts[i] - gap - cap)} ${LEN}`}
            strokeDashoffset={-(parts.slice(0, i).reduce((a, b) => a + b, 0) + (gap + cap) / 2)}
            opacity={active && active.id !== x.id ? 0.2 : 1}
            pointerEvents={onPick ? "stroke" : "none"}
            className={cn("transition-opacity duration-200", onPick && "cursor-pointer")}
            onClick={onPick && ((e) => { e.stopPropagation(); onPick(x.id); })}
          />
        ))}
      </svg>
      <span className="pointer-events-none absolute inset-0 grid place-content-center text-center">
        {active && <span className="mx-auto block max-w-[78px] truncate text-[12px] font-medium leading-tight text-muted">{active.label}</span>}
        <span className="block whitespace-nowrap text-[21px] font-bold leading-tight tracking-[-0.03em]">{short(active ? active.value : side.total)}</span>
      </span>
    </span>
  );
}

/* ─── Ro'yxat ─── */

function Rows({ side, active, onPick, onHover }: { side: Side; active: Slice | null; onPick: (id: string) => void; onHover?: (id: string | null) => void }) {
  if (side.slices.length === 0) return <p className="py-5 text-center text-[13.5px] text-faint">Bu oyda {side.label.toLowerCase()} yo&apos;q</p>;
  return side.slices.map((x) => {
    const share = x.value / side.total;
    return (
      <button
        key={x.id}
        type="button"
        aria-pressed={active?.id === x.id}
        onClick={() => onPick(x.id)}
        onMouseEnter={onHover && (() => onHover(x.id))}
        onMouseLeave={onHover && (() => onHover(null))}
        className={cn("flex min-h-[56px] w-full items-center gap-3 px-4 text-left transition-opacity duration-200 active:bg-hover", active && active.id !== x.id && "opacity-40")}
      >
        <span className="grid size-9 shrink-0 place-items-center rounded-full" style={{ background: x.color, color: x.ink }}>
          {createElement(x.icon ? financeIcon(x.icon) : Tag, { className: "size-[17px]", strokeWidth: 2.2 })}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15px] font-semibold leading-tight">{x.label}</span>
          <span className="mt-0.5 block text-[12.5px] leading-tight tabular-nums text-muted">{share < 0.005 ? "<1" : Math.round(share * 100)}%</span>
        </span>
        <span className="shrink-0 text-right text-[14.5px] font-semibold tabular-nums">{formatSom(x.value)}</span>
      </button>
    );
  });
}

function AllButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex h-11 w-full items-center justify-center gap-0.5 border-t border-border text-[13px] font-medium text-muted transition-colors hover:text-foreground active:bg-hover">
      Barchasi <ChevronRight className="size-3.5" />
    </button>
  );
}

/* ─── Mobil ─── */

export function MonthRings() {
  const { fin, catMap, month, setCatType, selectTab } = useMoliya();
  const sides = useSides(fin.transactions, catMap, month);
  const [type, setType] = useState<TransactionType>("EXPENSE");
  const [picked, setPicked] = useState<string | null>(null);
  const cur = sides.find((s) => s.type === type)!;
  // Oy almashganda tanlangan kategoriya yo'q bo'lib qolishi mumkin.
  const sel = cur.slices.find((x) => x.id === picked) ?? null;
  const pick = (id: string) => setPicked(sel?.id === id ? null : id);
  const open = (t: TransactionType) => { if (t !== type) { setType(t); setPicked(null); } };

  return (
    <section className="overflow-hidden rounded-[24px] border border-border bg-surface">
      <div className="grid grid-cols-2 gap-1 px-2 pt-5">
        {sides.map((s) => {
          const on = s.type === type;
          return (
            <div
              key={s.type}
              role="button"
              tabIndex={0}
              aria-pressed={on}
              aria-label={`${s.label}: ${formatSom(s.total)} so'm`}
              onClick={() => open(s.type)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(s.type); } }}
              className="flex cursor-pointer flex-col items-center rounded-[18px]"
            >
              <Ring side={s} active={on ? sel : null} onPick={on ? pick : undefined} className="max-w-[142px]" />
              <span className={cn("mt-4 rounded-full px-4 py-1.5 text-[13.5px] font-semibold transition-colors duration-200", on ? "bg-foreground text-background" : "text-muted")}>{s.label}</span>
              <span className="mt-1.5 min-h-[18px] text-[12px] text-muted">{s.change}</span>
            </div>
          );
        })}
      </div>

      <div className="mt-3.5 border-t border-border py-1.5"><Rows side={cur} active={sel} onPick={pick} /></div>
      <AllButton onClick={() => { setCatType(type); selectTab("kategoriya"); }} />
    </section>
  );
}

/* ─── Desktop ─── */

export function MonthRingsWide({ transactions, catMap, month, onOpenCategory }: {
  transactions: Transaction[];
  catMap: Map<string, FinanceCategory>;
  month: string;
  onOpenCategory: (type: TransactionType) => void;
}) {
  const sides = useSides(transactions, catMap, month);
  return (
    <section className="grid grid-cols-2 divide-x divide-border overflow-hidden rounded-xl border border-border bg-surface">
      {sides.map((s) => <WideSide key={s.type} side={s} onAll={() => onOpenCategory(s.type)} />)}
    </section>
  );
}

function WideSide({ side, onAll }: { side: Side; onAll: () => void }) {
  const [picked, setPicked] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const find = (id: string | null) => side.slices.find((x) => x.id === id) ?? null;
  const pick = (id: string) => setPicked((p) => (p === id ? null : id));
  const active = find(hover) ?? find(picked);
  return (
    <div className="flex min-w-0 flex-col">
      <div className="flex flex-col items-center px-4 pt-6">
        <Ring side={side} active={active} onPick={pick} className="max-w-[168px]" />
        <p className="mt-4 text-[15px] font-semibold">{side.label}</p>
        <p className="mt-0.5 min-h-[18px] text-[12px] text-muted">{side.change}</p>
      </div>
      <div className="mt-3.5 flex-1 border-t border-border py-1.5"><Rows side={side} active={active} onPick={pick} onHover={setHover} /></div>
      <AllButton onClick={onAll} />
    </div>
  );
}
