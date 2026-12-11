import { memo, useMemo } from "react";
import { addDays, addMonths, format } from "date-fns";
import { CalendarPlus, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { EVENT_COLORS, DAYS_SHORT } from "../utils/constants";
import {
    formatTime,
    getMonthCells,
    isSameDay,
    isToday,
    parseDateKey,
    toDateKey,
    toMinutes,
} from "../utils/dateHelpers";

function Sidebar({
    events,
    onEventClick,
    currentDate,
    onDateChange,
    colorFilter = null,
    onColorFilterChange,
    onCreateClick,
}) {
    const upcoming = useMemo(() => {
        const t = new Date();
        t.setHours(0, 0, 0, 0);
        return [...events]
            .filter((e) => parseDateKey(e.date) >= t && (colorFilter === null || (e.colorIdx ?? 0) === colorFilter))
            .sort((a, b) => {
                if (a.date !== b.date) return a.date.localeCompare(b.date);
                return toMinutes(a.startTime) - toMinutes(b.startTime);
            })
            .slice(0, 10);
    }, [events, colorFilter]);

    const countsByColor = useMemo(() => {
        const counts = new Map();
        events.forEach((e) => {
            const idx = e.colorIdx ?? 0;
            counts.set(idx, (counts.get(idx) ?? 0) + 1);
        });
        return counts;
    }, [events]);

    // Mini calendar grid for the visible month.
    const cells = useMemo(() => getMonthCells(currentDate), [currentDate]);
    const eventDays = useMemo(() => new Set(events.map((e) => e.date)), [events]);

    const prevMonth = () => onDateChange(addMonths(currentDate, -1), false);
    const nextMonth = () => onDateChange(addMonths(currentDate, 1), false);

    return (
        <aside className="w-72 flex-none border-l border-[var(--erp-line)] bg-[var(--erp-paper)] flex flex-col overflow-hidden h-full">
            {/* Mini calendar */}
            <div className="p-4 border-b border-[var(--erp-line)]">
                <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-bold text-[var(--erp-ink)]">
                        {format(currentDate, "MMMM yyyy")}
                    </span>
                    <div className="flex gap-1">
                        <button type="button" onClick={prevMonth} className="p-1.5 rounded-lg hover:bg-[var(--erp-canvas)] text-[var(--erp-slate)] transition cursor-pointer" aria-label="Previous month">
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button type="button" onClick={nextMonth} className="p-1.5 rounded-lg hover:bg-[var(--erp-canvas)] text-[var(--erp-slate)] transition cursor-pointer" aria-label="Next month">
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
                <div className="grid grid-cols-7 gap-0.5 text-center">
                    {DAYS_SHORT.map((d) => (
                        <div key={d} className="text-[11px] font-semibold text-[var(--erp-slate)] py-1">{d[0]}</div>
                    ))}
                    {cells.map((d, idx) => {
                        const isSelected = d && isSameDay(d, currentDate);
                        const hasEvent = d && eventDays.has(toDateKey(d));
                        return (
                            <button
                                key={idx}
                                type="button"
                                disabled={!d}
                                onClick={() => d && onDateChange(d, true)}
                                className={`text-xs rounded-full w-7 h-7 mx-auto flex items-center justify-center relative transition ${!d ? "" :
                                        isSelected
                                            ? "bg-[var(--erp-indigo)] text-white font-semibold"
                                            : isToday(d)
                                                ? "bg-[var(--erp-indigo-soft)] text-[var(--erp-indigo)] font-bold"
                                                : "text-[var(--erp-ink)] hover:bg-[var(--erp-canvas)] cursor-pointer"
                                    }`}
                            >
                                {d ? d.getDate() : ""}
                                {hasEvent && !isSelected && (
                                    <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--erp-indigo)]" />
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Category filter legend */}
            {onColorFilterChange && (
                <div className="px-4 py-3 border-b border-[var(--erp-line)]">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-semibold text-[var(--erp-slate)] uppercase tracking-wider">Labels</span>
                        {colorFilter !== null && (
                            <button
                                type="button"
                                onClick={() => onColorFilterChange(null)}
                                className="text-[11px] font-semibold text-[var(--erp-indigo)] hover:underline cursor-pointer"
                            >
                                Show all
                            </button>
                        )}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                        {EVENT_COLORS.map((c, idx) => {
                            const count = countsByColor.get(idx) ?? 0;
                            if (count === 0 && colorFilter !== idx) return null;
                            const active = colorFilter === idx;
                            return (
                                <button
                                    key={c.label}
                                    type="button"
                                    onClick={() => onColorFilterChange(active ? null : idx)}
                                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition cursor-pointer ${
                                        active
                                            ? `${c.bg} ${c.text} ${c.border}`
                                            : "bg-[var(--erp-canvas)] text-[var(--erp-slate)] border-[var(--erp-line)] hover:text-[var(--erp-ink)]"
                                    }`}
                                >
                                    <span className={`w-2 h-2 rounded-full ${c.solid}`} />
                                    <span>{c.label}</span>
                                    <span className="opacity-70">{count}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Upcoming */}
            <div className="flex-1 overflow-y-auto p-4">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-[11px] font-semibold text-[var(--erp-slate)] uppercase tracking-wider">
                        Upcoming
                    </h3>
                    <span className="text-[11px] font-semibold text-[var(--erp-slate)]">{upcoming.length}</span>
                </div>
                {upcoming.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-[var(--erp-line)] bg-[var(--erp-canvas)]/70 p-4 text-center">
                        <Clock className="w-5 h-5 text-[var(--erp-slate)] mx-auto mb-1.5" />
                        <p className="text-xs font-medium text-[var(--erp-slate)]">No upcoming meetings</p>
                        {onCreateClick && (
                            <button
                                type="button"
                                onClick={onCreateClick}
                                className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--erp-indigo)] hover:text-[var(--erp-indigo-strong)] cursor-pointer"
                            >
                                <CalendarPlus className="w-3.5 h-3.5" />
                                <span>Schedule meeting</span>
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="space-y-2">
                        {upcoming.map((ev) => {
                            const c = EVENT_COLORS[ev.colorIdx ?? 0];
                            const evDate = parseDateKey(ev.date);
                            const isEvToday = isToday(evDate);
                            const isTomorrow = isSameDay(evDate, addDays(new Date(), 1));
                            const label = isEvToday ? "Today" : isTomorrow ? "Tomorrow" : format(evDate, "MMM d");
                            return (
                                <button
                                    key={ev.id}
                                    type="button"
                                    onClick={() => onEventClick(ev)}
                                    className={`w-full text-left cursor-pointer rounded-xl p-2.5 border border-[var(--erp-line)] border-l-4 ${c.border} ${c.bg} hover:brightness-95 transition`}
                                >
                                    <p className={`text-xs font-bold ${c.text} truncate`}>{ev.title}</p>
                                    <p className="text-[11px] font-medium text-[var(--erp-slate)] mt-0.5">
                                        {label} · {formatTime(ev.startTime)}
                                    </p>
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>
        </aside>
    );
}

export default memo(Sidebar);
