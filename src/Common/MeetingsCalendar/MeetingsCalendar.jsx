import { useCallback, useMemo, useState } from "react";
import {
    Calendar,
    ChevronLeft,
    ChevronRight,
    PanelRightClose,
    PanelRightOpen,
    Plus,
    X,
} from "lucide-react";
import { EVENT_COLORS, SNAP_OPTIONS, VIEW_BTNS } from "./utils/constants";
import { generateId, toDateKey, toMinutes } from "./utils/dateHelpers";
import { useCalendarState } from "./hooks/useCalendarState";
import EventModal from "./Components/EventModal";
import MonthView from "./Components/MonthView";
import WeekView from "./Components/WeekView";
import DayView from "./Components/DayView";
import Sidebar from "./Components/Sidebar";

export default function MeetingsCalendar({
    seedEvents = [],
    embedded = false,
    title = 'Meetings',
    showCreateButton = true,
}) {
    const { view, setView, currentDate, setCurrentDate, navigate, goToday, goToDay, headerLabel } =
        useCalendarState("week");

    const [events, setEvents] = useState(seedEvents);
    const [modal, setModal] = useState(null); // { mode: "create"|"edit", event }
    const [sidebarOpen, setSidebarOpen] = useState(() => (typeof window !== "undefined" ? window.innerWidth >= 1024 : true));
    const [snapMinutes, setSnapMinutes] = useState(SNAP_OPTIONS[0]);
    const [colorFilter, setColorFilter] = useState(null);

    const visibleEvents = useMemo(
        () => (colorFilter === null ? events : events.filter((e) => (e.colorIdx ?? 0) === colorFilter)),
        [events, colorFilter]
    );

    // Stable callbacks so the memoized view components don't re-render needlessly.
    const openCreateModal = useCallback((date, startTime = "09:00", endTime = "10:00") => {
        setModal({
            mode: "create",
            event: {
                id: null,
                title: "",
                description: "",
                date: date instanceof Date ? toDateKey(date) : date,
                startTime,
                endTime,
                colorIdx: 0,
            },
        });
    }, []);

    const openEditModal = useCallback((ev) => {
        setModal({ mode: "edit", event: ev });
    }, []);

    const closeModal = useCallback(() => setModal(null), []);

    // Note: keep state updates flat. Calling setEvents inside a setModal updater
    // makes the updater impure, so React StrictMode runs it twice and the event
    // gets created (or mutated) twice.
    const handleSave = useCallback((form) => {
        if (!modal) return;
        if (modal.mode === "create") {
            setEvents((prev) => [...prev, { ...form, id: generateId() }]);
        } else {
            setEvents((prev) => prev.map((e) => (e.id === modal.event.id ? { ...form, id: e.id } : e)));
        }
        setModal(null);
    }, [modal]);

    const handleDelete = useCallback(() => {
        if (!modal) return;
        setEvents((prev) => prev.filter((e) => e.id !== modal.event.id));
        setModal(null);
    }, [modal]);

    // Reschedule / resize from drag-and-drop. Rejects updates that would make the
    // meeting end before it starts so invalid scheduling never persists.
    const handleEventUpdate = useCallback((id, patch) => {
        setEvents((prev) =>
            prev.map((e) => {
                if (e.id !== id) return e;
                const next = { ...e, ...patch };
                if (toMinutes(next.endTime) <= toMinutes(next.startTime)) return e;
                return next;
            })
        );
    }, []);

    const handleMonthDayClick = useCallback((d) => goToDay(d), [goToDay]);

    // Mini-calendar: `switchToDay` distinguishes a day pick from month paging.
    const handleSidebarDateChange = useCallback((d, switchToDay) => {
        if (switchToDay) goToDay(d);
        else setCurrentDate(d);
    }, [goToDay, setCurrentDate]);

    return (
        <div className={`relative flex flex-col bg-[var(--erp-paper)] select-none rounded-2xl border border-[var(--erp-line)] shadow-2xs overflow-hidden ${embedded ? 'h-[680px]' : 'min-h-[600px] h-[calc(100vh-8.75rem)]'}`}>
            {/* ── Top bar ── */}
            <header className="flex flex-wrap items-center justify-between gap-2.5 px-4 py-3 border-b border-[var(--erp-line)] bg-[var(--erp-paper)] flex-none">
                <div className="flex items-center gap-2.5 min-w-0">
                    {/* Sidebar toggle */}
                    <button
                        type="button"
                        onClick={() => setSidebarOpen((v) => !v)}
                        className="p-2 rounded-xl border border-[var(--erp-line)] bg-white hover:bg-[var(--erp-canvas)] text-[var(--erp-slate)] transition cursor-pointer"
                        aria-label="Toggle sidebar"
                        title={sidebarOpen ? "Hide mini calendar & upcoming" : "Show mini calendar & upcoming"}
                    >
                        {sidebarOpen ? <PanelRightClose className="w-4 h-4" /> : <PanelRightOpen className="w-4 h-4" />}
                    </button>

                    {/* Title badge */}
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-[var(--erp-indigo-soft)] text-[var(--erp-indigo)] flex items-center justify-center shrink-0">
                            <Calendar className="w-4 h-4" />
                        </div>
                        <span className="text-sm font-bold text-[var(--erp-ink)] hidden sm:block">{title}</span>
                    </div>

                    <div className="h-5 w-px bg-[var(--erp-line)] hidden sm:block" />

                    {/* Date navigation */}
                    <div className="flex items-center gap-1">
                        <button
                            type="button"
                            onClick={goToday}
                            className="px-3 py-1.5 text-xs font-semibold rounded-xl border border-[var(--erp-line)] bg-white text-[var(--erp-ink)] hover:bg-[var(--erp-canvas)] transition cursor-pointer"
                        >
                            Today
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            className="p-1.5 rounded-xl hover:bg-[var(--erp-canvas)] text-[var(--erp-slate)] transition cursor-pointer"
                            aria-label="Previous"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate(1)}
                            className="p-1.5 rounded-xl hover:bg-[var(--erp-canvas)] text-[var(--erp-slate)] transition cursor-pointer"
                            aria-label="Next"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>

                    <h1 className="text-sm sm:text-base font-bold text-[var(--erp-ink)] min-w-0 truncate">
                        {headerLabel}
                    </h1>

                    {colorFilter !== null && (
                        <button
                            type="button"
                            onClick={() => setColorFilter(null)}
                            className="hidden md:inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-[var(--erp-indigo-soft)] text-[var(--erp-indigo)] hover:bg-[var(--erp-indigo-light)] transition cursor-pointer"
                        >
                            <span>{EVENT_COLORS[colorFilter]?.label}</span>
                            <X className="w-3 h-3" />
                        </button>
                    )}
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                    {/* Snap-to-grid selector */}
                    {view !== "month" && (
                        <label className="hidden md:flex items-center gap-1.5 text-xs font-medium text-[var(--erp-slate)]">
                            <span>Snap</span>
                            <select
                                value={snapMinutes}
                                onChange={(e) => setSnapMinutes(Number(e.target.value))}
                                className="px-2.5 py-1.5 rounded-xl border border-[var(--erp-line)] bg-white text-[var(--erp-ink)] font-medium focus:outline-none focus:border-[var(--erp-indigo)]"
                            >
                                {SNAP_OPTIONS.map((s) => (
                                    <option key={s} value={s}>{s} min</option>
                                ))}
                            </select>
                        </label>
                    )}

                    {/* View switcher */}
                    <div className="inline-flex p-0.5 rounded-xl border border-[var(--erp-line)] bg-[var(--erp-canvas)] text-xs font-semibold">
                        {VIEW_BTNS.map((btn) => (
                            <button
                                key={btn.key}
                                type="button"
                                onClick={() => setView(btn.key)}
                                className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${view === btn.key
                                        ? "bg-[var(--erp-paper)] text-[var(--erp-indigo)] shadow-2xs"
                                        : "text-[var(--erp-slate)] hover:text-[var(--erp-ink)]"
                                    }`}
                            >
                                {btn.label}
                            </button>
                        ))}
                    </div>

                    {/* New meeting */}
                    {showCreateButton && (
                        <button
                            type="button"
                            onClick={() => openCreateModal(currentDate)}
                            className="flex items-center gap-1.5 px-3.5 py-2 bg-[var(--erp-indigo)] hover:bg-[var(--erp-indigo-strong)] text-white text-xs font-semibold rounded-xl transition cursor-pointer"
                        >
                            <Plus className="w-4 h-4" />
                            <span className="hidden sm:inline">New meeting</span>
                        </button>
                    )}
                </div>
            </header>

            {/* ── Body ── */}
            <div className="flex flex-1 min-h-0 overflow-hidden relative">
                {/* Calendar area */}
                <main className="flex flex-col flex-1 min-w-0 overflow-hidden bg-[var(--erp-paper)]">
                    {view === "month" && (
                        <MonthView
                            currentDate={currentDate}
                            events={visibleEvents}
                            onDayClick={handleMonthDayClick}
                            onEventClick={openEditModal}
                            onEventUpdate={handleEventUpdate}
                        />
                    )}
                    {view === "week" && (
                        <WeekView
                            currentDate={currentDate}
                            events={visibleEvents}
                            onSlotClick={openCreateModal}
                            onEventClick={openEditModal}
                            onEventUpdate={handleEventUpdate}
                            snapMinutes={snapMinutes}
                        />
                    )}
                    {view === "day" && (
                        <DayView
                            currentDate={currentDate}
                            events={visibleEvents}
                            onSlotClick={openCreateModal}
                            onEventClick={openEditModal}
                            onEventUpdate={handleEventUpdate}
                            snapMinutes={snapMinutes}
                        />
                    )}
                </main>

                {/* Desktop docked sidebar */}
                {sidebarOpen && (
                    <div className="hidden lg:flex">
                        <Sidebar
                            events={events}
                            onEventClick={openEditModal}
                            currentDate={currentDate}
                            onDateChange={handleSidebarDateChange}
                            colorFilter={colorFilter}
                            onColorFilterChange={setColorFilter}
                            onCreateClick={showCreateButton ? () => openCreateModal(currentDate) : null}
                        />
                    </div>
                )}

                {/* Mobile/tablet slide-over sidebar */}
                {sidebarOpen && (
                    <div className="lg:hidden fixed inset-0 z-50 flex justify-end bg-slate-900/25" onClick={() => setSidebarOpen(false)}>
                        <div className="h-full bg-[var(--erp-paper)] shadow-lg" onClick={(e) => e.stopPropagation()}>
                            <Sidebar
                                events={events}
                                onEventClick={(ev) => {
                                    setSidebarOpen(false);
                                    openEditModal(ev);
                                }}
                                currentDate={currentDate}
                                onDateChange={handleSidebarDateChange}
                                colorFilter={colorFilter}
                                onColorFilterChange={setColorFilter}
                                onCreateClick={showCreateButton ? () => {
                                    setSidebarOpen(false);
                                    openCreateModal(currentDate);
                                } : null}
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* ── Modal ── */}
            {modal && (
                <EventModal
                    mode={modal.mode}
                    event={modal.event}
                    onSave={handleSave}
                    onDelete={handleDelete}
                    onClose={closeModal}
                />
            )}
        </div>
    );
}
