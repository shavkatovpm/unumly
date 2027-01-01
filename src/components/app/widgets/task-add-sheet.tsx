"use client";

import { useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import type { Plan, PlanPriority } from "@/lib/types";
import { occupiedTimeSlots, startOfDay, toDateInputValue } from "@/lib/dates";
import { cn } from "@/lib/utils";
import { ADD_ROWS, AddBody, AddButtons, AddSheet, AddTitle, addRowCls } from "./add-sheet";
import { DatePickerPopover } from "./date-picker-popover";
import { TimePickerPopover } from "./time-picker-popover";

/* Mobil: yangi reja oynasi (Bugun, Agenda, Kalendar va nav'dagi "+"). Izoh,
   kichik vazifalar va eslatma — "Batafsil"da (TaskDetail). */

type CreateInput = { title: string; scope: "DAILY"; scheduledFor: string; time?: string; priority?: PlanPriority };

const PRIORITIES: { id: PlanPriority; label: string; dot: string }[] = [
  { id: "HIGH", label: "Muhim", dot: "bg-priority-high" },
  { id: "MEDIUM", label: "O'rta", dot: "bg-priority-medium" },
  { id: "LOW", label: "Past", dot: "bg-priority-low" },
];
const MONTHS = ["yan", "fev", "mar", "apr", "may", "iyun", "iyul", "avg", "sen", "okt", "noy", "dek"];

/** Qator bosilganda nom maydoni fokusi va klaviatura saqlanadi. */
const keepFocus = (e: React.MouseEvent) => e.preventDefault();

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function dateLabel(d: Date, today: Date) {
  const days = Math.round((startOfDay(d).getTime() - today.getTime()) / 86400000);
  if (days === 0) return "Bugun";
  if (days === 1) return "Ertaga";
  if (days === -1) return "Kecha";
  return `${d.getDate()}-${MONTHS[d.getMonth()]}`;
}

function Form({
  plans,
  defaultDate,
  onClose,
  onCreate,
  onDetail,
}: {
  plans: Plan[];
  defaultDate: Date;
  onClose: () => void;
  onCreate: (input: CreateInput) => void;
  onDetail: (draft: Plan) => void;
}) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(defaultDate);
  const [time, setTime] = useState("");
  const [priority, setPriority] = useState<PlanPriority | null>(null);
  const [picker, setPicker] = useState<null | "date" | "time">(null);
  const [today] = useState(() => startOfDay(new Date()));
  const [now] = useState(() => new Date());
  const dateRef = useRef<HTMLButtonElement>(null);
  const timeRef = useRef<HTMLButtonElement>(null);

  const iso = toDateInputValue(date);
  const todayIso = toDateInputValue(today);
  const isToday = iso === todayIso;
  // TaskDetail bilan bir xil qoida: o'tgan sana/vaqtga saqlab bo'lmaydi.
  const isDatePast = iso < todayIso;
  const nowHm = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const isTimePast = isToday && !!time && time < nowHm;
  const canSave = !!title.trim() && !isTimePast && !isDatePast;

  function save() {
    if (!canSave) return;
    onCreate({ title: title.trim(), scope: "DAILY", scheduledFor: iso, time: time || undefined, priority: priority ?? undefined });
    onClose();
  }

  function openDetail() {
    const t = title.trim();
    if (!t) return;
    onDetail({
      id: "__draft__", title: t, deferCount: 0, scope: "DAILY", scheduledFor: iso, time: time || undefined,
      priority: priority ?? undefined, status: "TODO", createdAt: new Date().toISOString(), order: 0,
    });
    onClose();
  }

  return (
    <>
      <AddBody>
      <AddTitle value={title} onChange={setTitle} placeholder="Reja nomi" autoFocus onEnter={save} />
      <div className={ADD_ROWS}>
        <button ref={dateRef} type="button" onMouseDown={keepFocus} onClick={() => setPicker("date")} className={addRowCls}>
          <span className="text-muted">Kun</span>
          <span className={cn("font-semibold", isDatePast && "text-danger")}>{dateLabel(date, today)}{isDatePast && ", o'tgan kun"}</span>
        </button>
        <button ref={timeRef} type="button" onMouseDown={keepFocus} onClick={() => setPicker("time")} className={addRowCls}>
          <span className="text-muted">Vaqt</span>
          <span className={cn("tabular-nums", !time ? "text-faint" : isTimePast ? "font-semibold text-danger" : "font-semibold")}>{time ? `${time}${isTimePast ? ", o'tib ketgan" : ""}` : "Tanlanmagan"}</span>
        </button>
        <div role="group" aria-label="Muhimlik" className="grid grid-cols-3 gap-1.5 py-3">
          {PRIORITIES.map((p) => {
            const on = p.id === priority;
            return (
              <button key={p.id} type="button" aria-pressed={on} onMouseDown={keepFocus} onClick={() => setPriority(on ? null : p.id)} className={cn("flex h-11 items-center justify-center gap-2 rounded-full border text-[14.5px] font-semibold transition-colors", on ? "border-foreground text-foreground" : "border-border text-muted")}>
                <span aria-hidden className={cn("size-2 rounded-full", p.dot)} />{p.label}
              </button>
            );
          })}
        </div>
        <button type="button" disabled={!title.trim()} onClick={openDetail} className={cn(addRowCls, "disabled:opacity-45")}>
          <span className="text-muted">Batafsil</span>
          <span className="flex items-center gap-1 text-[14.5px] text-muted">Izoh, eslatma <ChevronRight className="size-4" /></span>
        </button>
      </div>
      </AddBody>
      <AddButtons disabled={!canSave} save="Saqlash" onSave={save} onClose={onClose} />
      <DatePickerPopover
        open={picker === "date"}
        triggerRef={dateRef}
        today={today}
        selected={date}
        plans={plans}
        onSelect={(d) => { setDate(d); setPicker(null); }}
        onClose={() => setPicker(null)}
      />
      <TimePickerPopover
        open={picker === "time"}
        triggerRef={timeRef}
        value={time}
        onChange={setTime}
        onClear={() => setTime("")}
        onClose={() => setPicker(null)}
        disableBefore={isToday ? nowHm : undefined}
        occupiedSlots={occupiedTimeSlots(plans, iso)}
      />
    </>
  );
}

export function TaskAddSheet({
  open,
  onClose,
  ...form
}: {
  open: boolean;
  onClose: () => void;
  plans: Plan[];
  defaultDate: Date;
  onCreate: (input: CreateInput) => void;
  onDetail: (draft: Plan) => void;
}) {
  return (
    <AddSheet open={open} onClose={onClose} label="Yangi reja">
      <Form {...form} onClose={onClose} />
    </AddSheet>
  );
}
