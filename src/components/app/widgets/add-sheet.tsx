"use client";

/* Mobil qo'shish oynasi (reja, maqsad): pastdan chiqadi, yozish paytida
   klaviatura ustida turadi. Tutqichidan pastga tortib yoki fonni bosib yopiladi. */

import { useLayoutEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useDragControls } from "framer-motion";
import { cn } from "@/lib/utils";
import { useKeyboardArea } from "@/lib/use-keyboard-area";
import { useScrollLock } from "@/lib/use-scroll-lock";

const noopSubscribe = () => () => {};
const EASE = [0.32, 0.72, 0, 1] as const;

export function AddSheet({ open, onClose, label, children }: { open: boolean; onClose: () => void; label: string; children: React.ReactNode }) {
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {open && <motion.div key="scrim" aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} onClick={onClose} className="fixed inset-0 z-40 bg-black/55 md:hidden" />}
      {open && <Panel key="panel" onClose={onClose} label={label}>{children}</Panel>}
    </AnimatePresence>,
    document.body
  );
}

function Panel({ onClose, label, children }: { onClose: () => void; label: string; children: React.ReactNode }) {
  useScrollLock(true);
  const ref = useRef<HTMLDivElement>(null);
  const area = useKeyboardArea(ref, true);
  const drag = useDragControls();
  return (
    // Klaviaturadan yuqoridagi ko'rinadigan joy; oyna uning pastiga yopishadi.
    <div
      className={cn("pointer-events-none fixed inset-x-0 z-50 flex flex-col justify-end md:hidden", area.settled && "transition-[height] duration-200")}
      style={{ top: area.top, height: area.visibleHeight ?? "var(--tg-vh, 100dvh)", paddingTop: "var(--modal-safe-top)" }}
    >
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        data-sheet=""
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "110%", transition: { duration: 0.22, ease: "easeIn" } }}
        transition={{ duration: 0.36, ease: EASE }}
        drag="y"
        dragListener={false}
        dragControls={drag}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.5 }}
        dragMomentum={false}
        onDragEnd={(_, info) => { if (info.offset.y > 80 || info.velocity.y > 500) onClose(); }}
        className="pointer-events-auto flex min-h-0 flex-col rounded-t-[28px] bg-background"
        style={{ paddingBottom: area.typing ? 12 : "calc(env(safe-area-inset-bottom, 0px) + 20px)" }}
      >
        <div onPointerDown={(e) => drag.start(e)} className="flex shrink-0 touch-none justify-center pb-2 pt-3"><span className="h-1 w-9 rounded-full bg-border-strong" /></div>
        {children}
      </motion.div>
    </div>
  );
}

/** Suriladigan qism. Tugmalar (AddButtons) undan tashqarida — doim ko'rinib turadi. */
export function AddBody({ children }: { children: React.ReactNode }) {
  return <div className="min-h-0 overflow-y-auto overscroll-contain px-5">{children}</div>;
}

/** Nom maydoni: matnga qarab o'zi cho'ziladi. Shrift inline — globals.css mobil
 *  maydonlarni 16px qilib qo'yadi. */
export function AddTitle({ value, onChange, placeholder, autoFocus, onEnter }: { value: string; onChange: (v: string) => void; placeholder: string; autoFocus?: boolean; onEnter: () => void }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "0px";
    el.style.height = `${el.scrollHeight}px`;
  }, [value]);
  return (
    <textarea
      ref={ref}
      rows={1}
      autoFocus={autoFocus}
      value={value}
      aria-label={placeholder}
      placeholder={placeholder}
      enterKeyHint="done"
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); onEnter(); } }}
      style={{ fontSize: 23, outline: "none" }}
      className="block max-h-[120px] w-full resize-none bg-transparent pb-3 pt-1 font-bold leading-[1.2] tracking-[-0.03em] placeholder:text-faint/70"
    />
  );
}

/** Chiziqlar bilan ajratilgan qatorlar guruhi. */
export const ADD_ROWS = "divide-y divide-border border-y border-border";
export const addRowCls = "flex min-h-[54px] w-full items-center justify-between gap-4 text-left text-[16px]";

export function AddButtons({ disabled, save, onSave, onClose }: { disabled: boolean; save: string; onSave: () => void; onClose: () => void }) {
  return (
    <div className="grid shrink-0 grid-cols-[1fr_1.6fr] gap-2 px-5 pt-3.5">
      <button type="button" onClick={onClose} className="h-[52px] rounded-full border border-border text-[15.5px] font-semibold text-muted active:bg-hover">Bekor qilish</button>
      <button type="button" disabled={disabled} onClick={onSave} className="h-[52px] rounded-full bg-accent text-[15.5px] font-semibold text-accent-ink transition-opacity disabled:opacity-25">{save}</button>
    </div>
  );
}
