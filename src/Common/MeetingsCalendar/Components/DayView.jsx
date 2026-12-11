import { memo, useMemo } from "react";
import { format } from "date-fns";
import { isToday } from "../utils/dateHelpers";
import TimeGrid from "./TimeGrid";

function DayView({ currentDate, events, onSlotClick, onEventClick, onEventUpdate, snapMinutes }) {
    const days = useMemo(() => [currentDate], [currentDate]);

    const header = (
        <div className="flex border-b border-[var(--erp-line)] bg-[var(--erp-paper)]">
            <div className="w-14 flex-none" />
            <div className={`flex-1 min-w-0 py-3 text-center border-l border-[var(--erp-line)]/70 ${isToday(currentDate) ? 'bg-[var(--erp-indigo-soft)]/40' : ''}`}>
                <p className={`text-[11px] font-semibold uppercase tracking-wider ${isToday(currentDate) ? 'text-[var(--erp-indigo)]' : 'text-[var(--erp-slate)]'}`}>{format(currentDate, "EEEE")}</p>
                <span
                    className={`inline-flex items-center justify-center w-10 h-10 text-xl font-bold rounded-full mx-auto mt-1 ${isToday(currentDate) ? "bg-[var(--erp-indigo)] text-white" : "text-[var(--erp-ink)]"
                        }`}
                >
                    {currentDate.getDate()}
                </span>
            </div>
        </div>
    );

    return (
        <div className="flex flex-col flex-1 overflow-hidden">
            <TimeGrid days={days} events={events} header={header} onSlotMouseDown={onSlotClick} onEventClick={onEventClick} onEventUpdate={onEventUpdate} snapMinutes={snapMinutes} />
        </div>
    );
}

export default memo(DayView);
