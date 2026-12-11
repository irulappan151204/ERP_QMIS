import React, { useEffect, useMemo, useState } from 'react'
import {
    Calendar,
    CalendarDays,
    ChevronLeft,
    ChevronRight,
    Columns3,
    LayoutGrid,
    List,
    Pencil,
    Plus,
    Search,
    Trash2,
    X,
} from 'lucide-react'
import { toast } from 'react-toastify'
import {
    ACADEMIC_EVENT_TYPES,
    getAcademicCalendarRoleConfig,
    getAllCalendarItems,
    addCustomCalendarItem,
    updateCustomCalendarItem,
    deleteCustomCalendarItem,
} from './academicCalendarData'
import { CALENDAR_UPDATED_EVENT } from '../Activities/activitiesData'
import FeedbackState from '../ui/FeedbackState'
import {
    addDays,
    format,
    formatRangeLabel,
    getItemsForDate,
    getItemsInMonth,
    getMonthCells,
    getUpcomingItems,
    getWeekCells,
    isSameMonth,
    isToday,
    toDateKey,
} from './utils'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const TYPE_KEYS = Object.keys(ACADEMIC_EVENT_TYPES)
const MANAGE_ROLES = new Set(['superAdmin', 'superadmin', 'admin', 'principal', 'coordinator'])

const TypeBadge = ({ type }) => {
    const meta = ACADEMIC_EVENT_TYPES[type]
    if (!meta) return null
    return (
        <span
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold border"
            style={{ backgroundColor: meta.soft, color: meta.color, borderColor: meta.border }}
        >
            <span className="size-1.5 rounded-full shrink-0" style={{ backgroundColor: meta.color }} />
            {meta.label}
        </span>
    )
}

const AcademicCalendarPage = ({ roleKey }) => {
    const roleConfig = getAcademicCalendarRoleConfig(roleKey)
    const canManageEvents = MANAGE_ROLES.has(roleKey) || MANAGE_ROLES.has(String(roleKey || '').toLowerCase())

    const [currentDate, setCurrentDate] = useState(() => new Date(2026, 6, 1))
    const [selectedDate, setSelectedDate] = useState('2026-07-20')
    const [activeTypes, setActiveTypes] = useState(() => new Set(TYPE_KEYS))
    const [calendarRefresh, setCalendarRefresh] = useState(0)
    const [viewMode, setViewMode] = useState('month') // 'month' | 'week' | 'agenda'
    const [sidebarTab, setSidebarTab] = useState('selected') // 'selected' | 'month' | 'upcoming'
    const [searchQuery, setSearchQuery] = useState('')
    const [showEventModal, setShowEventModal] = useState(false)
    const [editingEventId, setEditingEventId] = useState(null)

    const [eventForm, setEventForm] = useState({
        title: '',
        type: 'event',
        startDate: '2026-07-20',
        endDate: '2026-07-20',
        description: '',
    })

    useEffect(() => {
        const refresh = () => setCalendarRefresh((value) => value + 1)
        window.addEventListener(CALENDAR_UPDATED_EVENT, refresh)
        window.addEventListener('focus', refresh)
        return () => {
            window.removeEventListener(CALENDAR_UPDATED_EVENT, refresh)
            window.removeEventListener('focus', refresh)
        }
    }, [])

    const allItems = useMemo(() => {
        void calendarRefresh
        return getAllCalendarItems()
    }, [calendarRefresh])

    const filteredItems = useMemo(() => {
        return allItems
            .filter((item) => activeTypes.has(item.type))
            .filter((item) => {
                if (!searchQuery.trim()) return true
                const q = searchQuery.toLowerCase()
                return (
                    item.title.toLowerCase().includes(q) ||
                    (item.description && item.description.toLowerCase().includes(q))
                )
            })
    }, [allItems, activeTypes, searchQuery])

    const categoryCounts = useMemo(() => {
        const counts = { holiday: 0, exam: 0, event: 0 }
        allItems.forEach((item) => {
            if (counts[item.type] !== undefined) counts[item.type] += 1
        })
        return counts
    }, [allItems])

    const cells = useMemo(() => getMonthCells(currentDate), [currentDate])
    const weekCells = useMemo(() => getWeekCells(selectedDate ? new Date(`${selectedDate}T00:00:00`) : currentDate), [currentDate, selectedDate])
    const monthItems = useMemo(() => getItemsInMonth(filteredItems, currentDate), [filteredItems, currentDate])
    const upcoming = useMemo(() => getUpcomingItems(filteredItems, new Date(2026, 6, 1), 12), [filteredItems])
    const selectedItems = useMemo(
        () => (selectedDate ? getItemsForDate(filteredItems, selectedDate) : []),
        [filteredItems, selectedDate]
    )

    const toggleType = (key) => {
        setActiveTypes((prev) => {
            const next = new Set(prev)
            if (next.has(key)) {
                if (next.size === 1) return prev
                next.delete(key)
            } else {
                next.add(key)
            }
            return next
        })
    }

    const goPrev = () => {
        if (viewMode === 'week') {
            const base = selectedDate ? new Date(`${selectedDate}T00:00:00`) : currentDate
            const prevWeek = addDays(base, -7)
            setSelectedDate(toDateKey(prevWeek))
            setCurrentDate(new Date(prevWeek.getFullYear(), prevWeek.getMonth(), 1))
            return
        }
        setCurrentDate((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1))
    }

    const goNext = () => {
        if (viewMode === 'week') {
            const base = selectedDate ? new Date(`${selectedDate}T00:00:00`) : currentDate
            const nextWeek = addDays(base, 7)
            setSelectedDate(toDateKey(nextWeek))
            setCurrentDate(new Date(nextWeek.getFullYear(), nextWeek.getMonth(), 1))
            return
        }
        setCurrentDate((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1))
    }

    const goToday = () => {
        const today = new Date()
        setCurrentDate(new Date(today.getFullYear(), today.getMonth(), 1))
        setSelectedDate(toDateKey(today))
        setSidebarTab('selected')
    }

    const openCreateModal = (dateKey = selectedDate || toDateKey(new Date())) => {
        setEditingEventId(null)
        setEventForm({
            title: '',
            type: 'event',
            startDate: dateKey,
            endDate: dateKey,
            description: '',
        })
        setShowEventModal(true)
    }

    const openEditModal = (item) => {
        setEditingEventId(item.id)
        setEventForm({
            title: item.title || '',
            type: item.type || 'event',
            startDate: item.startDate,
            endDate: item.endDate || item.startDate,
            description: item.description || '',
        })
        setShowEventModal(true)
    }

    const handleSaveEvent = (e) => {
        e.preventDefault()
        if (!eventForm.title.trim()) {
            toast.error('Event title is required.')
            return
        }
        const start = eventForm.startDate
        const end = eventForm.endDate && eventForm.endDate >= start ? eventForm.endDate : start

        if (editingEventId) {
            updateCustomCalendarItem(editingEventId, {
                title: eventForm.title.trim(),
                type: eventForm.type,
                startDate: start,
                endDate: end,
                description: eventForm.description.trim(),
            })
            toast.success('Academic event updated.')
        } else {
            addCustomCalendarItem({
                title: eventForm.title.trim(),
                type: eventForm.type,
                startDate: start,
                endDate: end,
                description: eventForm.description.trim(),
            })
            toast.success('Academic event scheduled.')
        }

        const startObj = new Date(`${start}T00:00:00`)
        setCurrentDate(new Date(startObj.getFullYear(), startObj.getMonth(), 1))
        setSelectedDate(start)
        setSidebarTab('selected')
        setCalendarRefresh((k) => k + 1)
        setShowEventModal(false)
    }

    const handleDeleteCustom = (id) => {
        deleteCustomCalendarItem(id)
        setCalendarRefresh((k) => k + 1)
        toast.info('Custom calendar event removed.')
    }

    if (!roleConfig) {
        return (
            <FeedbackState
                kind='permission'
                title='Academic calendar unavailable'
                description='Calendar visibility is not configured for this role.'
            />
        )
    }

    const pageTitle = roleConfig.pageTitle ?? 'Academic Calendar'
    const periodLabel =
        viewMode === 'week' && weekCells.length === 7
            ? `${format(weekCells[0], 'MMM d')} – ${format(weekCells[6], 'MMM d, yyyy')}`
            : format(currentDate, 'MMMM yyyy')

    return (
        <div className="space-y-5 pb-8">
            {/* Editorial Unified Calendar Header */}
            <header className="flex flex-col gap-4 border-b border-[var(--erp-line)] pb-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0">
                    <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="inline-flex size-9 items-center justify-center rounded-xl bg-[#EEF2FF] border border-[#C7D2FE] text-[var(--erp-indigo)]">
                            <CalendarDays size={18} />
                        </span>
                        <h1 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--erp-ink)]">
                            {pageTitle}
                        </h1>
                        <span className="rounded-full bg-[#EEF2FF] border border-[#C7D2FE] px-2.5 py-0.5 text-xs font-semibold text-[var(--erp-indigo)]">
                            Session 2026–27
                        </span>
                    </div>
                    <p className="mt-1 text-sm text-[var(--erp-slate)]">
                        School holidays, examination windows, and key institutional milestones.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex items-center rounded-xl border border-[var(--erp-line)] bg-[var(--erp-canvas)] p-1">
                        {[
                            { id: 'month', label: 'Month', icon: LayoutGrid },
                            { id: 'week', label: 'Week', icon: Columns3 },
                            { id: 'agenda', label: 'Agenda', icon: List },
                        ].map((mode) => {
                            const Icon = mode.icon
                            const active = viewMode === mode.id
                            return (
                                <button
                                    key={mode.id}
                                    type="button"
                                    onClick={() => setViewMode(mode.id)}
                                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                                        active
                                            ? 'bg-white text-[var(--erp-indigo)] shadow-2xs border border-[var(--erp-line)]/70'
                                            : 'text-[var(--erp-slate)] hover:text-[var(--erp-ink)]'
                                    }`}
                                >
                                    <Icon size={13} />
                                    {mode.label}
                                </button>
                            )
                        })}
                    </div>

                    <button
                        type="button"
                        onClick={goToday}
                        className="rounded-xl border border-[var(--erp-line)] bg-white px-3.5 py-2 text-xs font-semibold text-[var(--erp-ink)] hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                        Today
                    </button>

                    <div className="inline-flex items-center rounded-xl border border-[var(--erp-line)] bg-white">
                        <button
                            type="button"
                            onClick={goPrev}
                            className="p-2 text-[var(--erp-slate)] hover:bg-slate-50 hover:text-[var(--erp-ink)] rounded-l-xl transition-colors cursor-pointer"
                            aria-label="Previous period"
                        >
                            <ChevronLeft size={15} />
                        </button>
                        <span className="min-w-[144px] px-2 text-center text-xs font-bold text-[var(--erp-ink)]">
                            {periodLabel}
                        </span>
                        <button
                            type="button"
                            onClick={goNext}
                            className="p-2 text-[var(--erp-slate)] hover:bg-slate-50 hover:text-[var(--erp-ink)] rounded-r-xl transition-colors cursor-pointer"
                            aria-label="Next period"
                        >
                            <ChevronRight size={15} />
                        </button>
                    </div>

                    {canManageEvents && (
                        <button
                            type="button"
                            onClick={() => openCreateModal()}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--erp-indigo)] px-3.5 py-2 text-xs font-semibold text-white shadow-2xs hover:bg-[var(--erp-indigo-strong)] transition-colors cursor-pointer"
                        >
                            <Plus size={14} /> Schedule Event
                        </button>
                    )}
                </div>
            </header>

            {/* Compact Filter + Search Toolbar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 rounded-2xl border border-[var(--erp-line)] bg-white px-4 py-3 shadow-2xs">
                <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--erp-slate)] mr-1">
                        Show
                    </span>
                    {TYPE_KEYS.map((key) => {
                        const meta = ACADEMIC_EVENT_TYPES[key]
                        const active = activeTypes.has(key)
                        return (
                            <button
                                key={key}
                                type="button"
                                onClick={() => toggleType(key)}
                                aria-pressed={active}
                                className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer"
                                style={
                                    active
                                        ? { backgroundColor: meta.soft, color: meta.color, borderColor: meta.border }
                                        : { backgroundColor: '#FFFFFF', color: 'var(--erp-slate)', borderColor: 'var(--erp-line)' }
                                }
                            >
                                <span
                                    className="size-2 rounded-full shrink-0"
                                    style={{ backgroundColor: active ? meta.color : '#CBD5E1' }}
                                />
                                <span>{meta.label}</span>
                                <span className="rounded-full bg-white/75 px-1.5 py-0 text-[10px] font-bold">
                                    {categoryCounts[key]}
                                </span>
                            </button>
                        )
                    })}
                </div>

                <div className="relative min-w-[240px]">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--erp-slate)]" />
                    <input
                        type="text"
                        placeholder="Search holidays, exams, events..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full rounded-xl border border-[var(--erp-line)] bg-[var(--erp-canvas)]/70 py-1.5 pl-8.5 pr-8 text-xs text-[var(--erp-ink)] outline-none transition-colors placeholder:text-[var(--erp-slate)] focus:border-[var(--erp-indigo)] focus:bg-white focus:ring-2 focus:ring-[var(--erp-indigo)]/15"
                    />
                    {searchQuery && (
                        <button
                            type="button"
                            onClick={() => setSearchQuery('')}
                            aria-label="Clear search"
                            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[var(--erp-slate)] hover:text-[var(--erp-ink)] cursor-pointer"
                        >
                            <X size={13} />
                        </button>
                    )}
                </div>
            </div>

            {/* VIEW MODE: MONTH OR WEEK + INSPECTOR SIDEBAR */}
            {(viewMode === 'month' || viewMode === 'week') && (
                <div className="grid gap-5 xl:grid-cols-[1fr_340px]">
                    {/* Primary Calendar Canvas */}
                    <div className="overflow-hidden rounded-2xl border border-[var(--erp-line)] bg-white shadow-2xs">
                        {viewMode === 'month' ? (
                            <>
                                <div className="grid grid-cols-7 border-b border-[var(--erp-line)] bg-[var(--erp-canvas)]/70">
                                    {WEEKDAYS.map((day) => (
                                        <div
                                            key={day}
                                            className="py-2.5 text-center text-[11px] font-bold uppercase tracking-wider text-[var(--erp-slate)]"
                                        >
                                            <span className="hidden sm:inline">{day}</span>
                                            <span className="sm:hidden">{day.slice(0, 1)}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="grid grid-cols-7 auto-rows-fr">
                                    {cells.map((day) => {
                                        const key = toDateKey(day)
                                        const inMonth = isSameMonth(day, currentDate)
                                        const dayItems = getItemsForDate(filteredItems, day)
                                        const selected = selectedDate === key
                                        const today = isToday(day)
                                        const visibleChips = dayItems.slice(0, 2)
                                        const extra = dayItems.length - visibleChips.length

                                        return (
                                            <button
                                                key={key}
                                                type="button"
                                                onClick={() => {
                                                    setSelectedDate(key)
                                                    setSidebarTab('selected')
                                                }}
                                                className={`min-h-[68px] sm:min-h-[108px] border-b border-r border-[var(--erp-line)]/70 p-1.5 sm:p-2 text-left transition-colors cursor-pointer flex flex-col justify-between ${
                                                    selected
                                                        ? 'bg-[#EEF2FF]/60 ring-2 ring-[var(--erp-indigo)]/50 ring-inset'
                                                        : 'hover:bg-[var(--erp-canvas)]/60'
                                                } ${!inMonth ? 'bg-[var(--erp-canvas)]/40 text-slate-300' : 'bg-white'}`}
                                            >
                                                <div className="flex items-center justify-between w-full">
                                                    <span
                                                        className={`inline-flex size-6.5 items-center justify-center rounded-full text-xs font-semibold ${
                                                            today
                                                                ? 'bg-[var(--erp-indigo)] text-white'
                                                                : selected
                                                                ? 'bg-[#EEF2FF] text-[var(--erp-indigo)] font-bold'
                                                                : inMonth
                                                                ? 'text-[var(--erp-ink)]'
                                                                : 'text-slate-300'
                                                        }`}
                                                    >
                                                        {format(day, 'd')}
                                                    </span>
                                                    {dayItems.length > 0 && (
                                                        <span className="hidden sm:inline-flex rounded-full bg-slate-100 px-1.5 text-[10px] font-bold text-[var(--erp-slate)]">
                                                            {dayItems.length}
                                                        </span>
                                                    )}
                                                </div>

                                                {/* Mobile dot indicators */}
                                                {dayItems.length > 0 && (
                                                    <div className="mt-1 flex items-center justify-center gap-0.5 sm:hidden">
                                                        {dayItems.slice(0, 3).map((item) => (
                                                            <span
                                                                key={item.id}
                                                                className="size-1.5 rounded-full"
                                                                style={{ backgroundColor: ACADEMIC_EVENT_TYPES[item.type]?.color }}
                                                            />
                                                        ))}
                                                    </div>
                                                )}

                                                {/* Desktop event bars */}
                                                <div className="mt-1.5 hidden sm:block space-y-1 w-full">
                                                    {visibleChips.map((item) => {
                                                        const meta = ACADEMIC_EVENT_TYPES[item.type]
                                                        return (
                                                            <div
                                                                key={item.id}
                                                                className="truncate rounded-md border-l-2 px-1.5 py-0.5 text-[11px] font-semibold leading-tight"
                                                                style={{
                                                                    backgroundColor: meta.soft,
                                                                    color: meta.color,
                                                                    borderLeftColor: meta.color,
                                                                }}
                                                                title={item.title}
                                                            >
                                                                {item.title}
                                                            </div>
                                                        )
                                                    })}
                                                    {extra > 0 && (
                                                        <p className="px-1 text-[10px] font-semibold text-[var(--erp-slate)]">
                                                            +{extra} more
                                                        </p>
                                                    )}
                                                </div>
                                            </button>
                                        )
                                    })}
                                </div>
                            </>
                        ) : (
                            /* Week View */
                            <div className="divide-y divide-[var(--erp-line)]">
                                {weekCells.map((day) => {
                                    const key = toDateKey(day)
                                    const dayItems = getItemsForDate(filteredItems, day)
                                    const selected = selectedDate === key
                                    const today = isToday(day)
                                    return (
                                        <div
                                            key={key}
                                            onClick={() => {
                                                setSelectedDate(key)
                                                setSidebarTab('selected')
                                            }}
                                            className={`flex flex-col sm:flex-row sm:items-start gap-3 p-4 cursor-pointer transition-colors ${
                                                selected ? 'bg-[#EEF2FF]/40' : 'hover:bg-[var(--erp-canvas)]/60'
                                            }`}
                                        >
                                            <div className="flex sm:flex-col items-center sm:items-start gap-2 sm:w-28 shrink-0">
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--erp-slate)]">
                                                    {format(day, 'EEE')}
                                                </span>
                                                <span
                                                    className={`inline-flex size-8 items-center justify-center rounded-xl text-sm font-bold ${
                                                        today
                                                            ? 'bg-[var(--erp-indigo)] text-white'
                                                            : selected
                                                            ? 'bg-[#EEF2FF] text-[var(--erp-indigo)] border border-[#C7D2FE]'
                                                            : 'bg-[var(--erp-canvas)] text-[var(--erp-ink)] border border-[var(--erp-line)]'
                                                    }`}
                                                >
                                                    {format(day, 'd')}
                                                </span>
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                {dayItems.length === 0 ? (
                                                    <p className="text-xs text-[var(--erp-slate)] py-1.5">No events scheduled</p>
                                                ) : (
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                                        {dayItems.map((item) => {
                                                            const meta = ACADEMIC_EVENT_TYPES[item.type] || ACADEMIC_EVENT_TYPES.event
                                                            return (
                                                                <div
                                                                    key={item.id}
                                                                    className="rounded-xl border p-3"
                                                                    style={{
                                                                        backgroundColor: meta.soft,
                                                                        borderColor: meta.border,
                                                                    }}
                                                                >
                                                                    <div className="flex items-center justify-between gap-2">
                                                                        <span className="text-xs font-bold truncate" style={{ color: meta.color }}>
                                                                            {item.title}
                                                                        </span>
                                                                        <span className="text-[10px] font-semibold uppercase" style={{ color: meta.color }}>
                                                                            {meta.label}
                                                                        </span>
                                                                    </div>
                                                                    {item.description && (
                                                                        <p className="text-xs text-[var(--erp-slate)] mt-1 line-clamp-2">
                                                                            {item.description}
                                                                        </p>
                                                                    )}
                                                                </div>
                                                            )
                                                        })}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        )}
                    </div>

                    {/* Unified Inspector Sidebar */}
                    <aside className="rounded-2xl border border-[var(--erp-line)] bg-white shadow-2xs flex flex-col overflow-hidden">
                        <div className="grid grid-cols-3 gap-1 border-b border-[var(--erp-line)] bg-[var(--erp-canvas)] p-1.5">
                            {[
                                { key: 'selected', label: 'Day' },
                                { key: 'month', label: `Month (${monthItems.length})` },
                                { key: 'upcoming', label: 'Upcoming' },
                            ].map((tab) => (
                                <button
                                    key={tab.key}
                                    type="button"
                                    onClick={() => setSidebarTab(tab.key)}
                                    className={`rounded-lg py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                                        sidebarTab === tab.key
                                            ? 'bg-white text-[var(--erp-indigo)] shadow-2xs border border-[var(--erp-line)]/70'
                                            : 'text-[var(--erp-slate)] hover:text-[var(--erp-ink)]'
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        <div className="p-4 flex-1 overflow-y-auto max-h-[540px] space-y-3 ui-scrollbar">
                            {sidebarTab === 'selected' && (
                                <>
                                    <div className="flex items-center justify-between border-b border-[var(--erp-line)] pb-2.5">
                                        <div>
                                            <h3 className="text-xs font-bold text-[var(--erp-ink)]">
                                                {selectedDate
                                                    ? formatRangeLabel(selectedDate, selectedDate)
                                                    : 'Select a Date'}
                                            </h3>
                                            <p className="text-[11px] text-[var(--erp-slate)]">
                                                {selectedItems.length} scheduled item{selectedItems.length === 1 ? '' : 's'}
                                            </p>
                                        </div>
                                        {canManageEvents && selectedDate && (
                                            <button
                                                type="button"
                                                onClick={() => openCreateModal(selectedDate)}
                                                className="inline-flex items-center gap-1 rounded-lg bg-[#EEF2FF] border border-[#C7D2FE] px-2.5 py-1 text-[11px] font-semibold text-[var(--erp-indigo)] hover:bg-[#E0E7FF] transition-colors cursor-pointer"
                                            >
                                                <Plus size={12} /> Add
                                            </button>
                                        )}
                                    </div>

                                    {!selectedDate || selectedItems.length === 0 ? (
                                        <div className="py-10 text-center space-y-2">
                                            <Calendar size={22} className="mx-auto text-slate-300" />
                                            <p className="text-xs font-medium text-[var(--erp-ink)]">No events on this day</p>
                                            <p className="text-[11px] text-[var(--erp-slate)]">
                                                Pick another highlighted date on the grid or schedule a new milestone.
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="space-y-2.5">
                                            {selectedItems.map((item) => {
                                                const meta = ACADEMIC_EVENT_TYPES[item.type] || ACADEMIC_EVENT_TYPES.event
                                                const isCustom = item.isCustom || String(item.id).startsWith('custom-evt-')
                                                return (
                                                    <div
                                                        key={item.id}
                                                        className="rounded-xl border border-[var(--erp-line)] bg-[var(--erp-canvas)]/40 p-3 space-y-1.5"
                                                        style={{ borderLeftWidth: 3, borderLeftColor: meta.color }}
                                                    >
                                                        <div className="flex items-center justify-between gap-2">
                                                            <TypeBadge type={item.type} />
                                                            {canManageEvents && isCustom && (
                                                                <div className="flex items-center gap-1">
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => openEditModal(item)}
                                                                        aria-label={`Edit ${item.title}`}
                                                                        className="rounded p-1 text-[var(--erp-slate)] hover:bg-white hover:text-[var(--erp-indigo)] cursor-pointer"
                                                                    >
                                                                        <Pencil size={12} />
                                                                    </button>
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => handleDeleteCustom(item.id)}
                                                                        aria-label={`Delete ${item.title}`}
                                                                        className="rounded p-1 text-[var(--erp-slate)] hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                                                                    >
                                                                        <Trash2 size={12} />
                                                                    </button>
                                                                </div>
                                                            )}
                                                        </div>
                                                        <p className="text-xs font-bold text-[var(--erp-ink)]">{item.title}</p>
                                                        <p className="text-[11px] text-[var(--erp-slate)]">
                                                            {formatRangeLabel(item.startDate, item.endDate)}
                                                        </p>
                                                        {item.description && (
                                                            <p className="text-xs text-[var(--erp-slate)] leading-relaxed pt-1 border-t border-[var(--erp-line)]/70">
                                                                {item.description}
                                                            </p>
                                                        )}
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    )}
                                </>
                            )}

                            {(sidebarTab === 'month' || sidebarTab === 'upcoming') && (
                                <div className="space-y-2">
                                    {(sidebarTab === 'month' ? monthItems : upcoming).length === 0 ? (
                                        <p className="py-8 text-center text-xs text-[var(--erp-slate)]">
                                            No matching items in this range.
                                        </p>
                                    ) : (
                                        (sidebarTab === 'month' ? monthItems : upcoming).map((item) => {
                                            const meta = ACADEMIC_EVENT_TYPES[item.type] || ACADEMIC_EVENT_TYPES.event
                                            return (
                                                <button
                                                    key={item.id}
                                                    type="button"
                                                    onClick={() => {
                                                        const d = new Date(`${item.startDate}T00:00:00`)
                                                        setCurrentDate(new Date(d.getFullYear(), d.getMonth(), 1))
                                                        setSelectedDate(item.startDate)
                                                        setSidebarTab('selected')
                                                    }}
                                                    className="flex w-full items-start gap-2.5 rounded-xl border border-[var(--erp-line)]/80 bg-[var(--erp-canvas)]/30 p-2.5 text-left hover:border-[var(--erp-indigo)] hover:bg-[#EEF2FF]/30 transition-colors cursor-pointer"
                                                >
                                                    <span
                                                        className="mt-1.5 size-2 shrink-0 rounded-full"
                                                        style={{ backgroundColor: meta.color }}
                                                    />
                                                    <div className="min-w-0 flex-1">
                                                        <p className="truncate text-xs font-semibold text-[var(--erp-ink)]">
                                                            {item.title}
                                                        </p>
                                                        <p className="text-[11px] text-[var(--erp-slate)] mt-0.5">
                                                            {meta.label} · {formatRangeLabel(item.startDate, item.endDate)}
                                                        </p>
                                                    </div>
                                                </button>
                                            )
                                        })
                                    )}
                                </div>
                            )}
                        </div>
                    </aside>
                </div>
            )}

            {/* VIEW MODE: AGENDA / TIMELINE LIST */}
            {viewMode === 'agenda' && (
                <div className="rounded-2xl border border-[var(--erp-line)] bg-white shadow-2xs p-5 space-y-4">
                    <div className="flex items-center justify-between border-b border-[var(--erp-line)] pb-3">
                        <div>
                            <h2 className="text-base font-bold text-[var(--erp-ink)]">Chronological Academic Agenda</h2>
                            <p className="text-xs text-[var(--erp-slate)] mt-0.5">
                                {filteredItems.length} scheduled event{filteredItems.length === 1 ? '' : 's'} matching current filters.
                            </p>
                        </div>
                    </div>

                    {filteredItems.length === 0 ? (
                        <div className="py-12 text-center text-xs text-[var(--erp-slate)]">
                            No academic events match your current filters.
                        </div>
                    ) : (
                        <div className="divide-y divide-[var(--erp-line)]/70">
                            {filteredItems.map((item) => {
                                const isCustom = item.isCustom || String(item.id).startsWith('custom-evt-')
                                return (
                                    <div key={item.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[var(--erp-canvas)]/60 px-3 rounded-xl transition-colors">
                                        <div className="flex items-start gap-3.5 min-w-0">
                                            <div className="size-11 rounded-xl bg-[#EEF2FF] border border-[#C7D2FE] flex flex-col items-center justify-center shrink-0 text-[var(--erp-indigo)]">
                                                <span className="text-[10px] uppercase font-bold tracking-wider">
                                                    {format(new Date(`${item.startDate}T00:00:00`), 'MMM')}
                                                </span>
                                                <span className="text-sm font-bold leading-none mt-0.5">
                                                    {format(new Date(`${item.startDate}T00:00:00`), 'dd')}
                                                </span>
                                            </div>
                                            <div className="min-w-0">
                                                <div className="flex items-center gap-2 flex-wrap">
                                                    <h3 className="text-sm font-semibold text-[var(--erp-ink)]">{item.title}</h3>
                                                    <TypeBadge type={item.type} />
                                                </div>
                                                <p className="text-xs text-[var(--erp-slate)] mt-0.5">
                                                    {formatRangeLabel(item.startDate, item.endDate)}
                                                </p>
                                                {item.description && (
                                                    <p className="text-xs text-[var(--erp-slate)] mt-1 max-w-2xl leading-relaxed">
                                                        {item.description}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2 shrink-0">
                                            {canManageEvents && isCustom && (
                                                <>
                                                    <button
                                                        type="button"
                                                        onClick={() => openEditModal(item)}
                                                        className="rounded-xl border border-[var(--erp-line)] bg-white px-2.5 py-1.5 text-xs font-semibold text-[var(--erp-ink)] hover:bg-slate-50 cursor-pointer"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDeleteCustom(item.id)}
                                                        className="rounded-xl border border-rose-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer"
                                                    >
                                                        Delete
                                                    </button>
                                                </>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    const d = new Date(`${item.startDate}T00:00:00`)
                                                    setCurrentDate(new Date(d.getFullYear(), d.getMonth(), 1))
                                                    setSelectedDate(item.startDate)
                                                    setSidebarTab('selected')
                                                    setViewMode('month')
                                                }}
                                                className="rounded-xl border border-[var(--erp-line)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--erp-ink)] hover:border-[var(--erp-indigo)] hover:text-[var(--erp-indigo)] transition-colors cursor-pointer"
                                            >
                                                Open in Month
                                            </button>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </div>
            )}

            {/* SCHEDULE / EDIT ACADEMIC EVENT MODAL */}
            {showEventModal && (
                <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs overflow-y-auto">
                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-[var(--erp-line)] text-xs">
                        <div className="flex items-center justify-between border-b border-[var(--erp-line)] pb-3 mb-4">
                            <h3 className="text-base font-bold text-[var(--erp-ink)]">
                                {editingEventId ? 'Edit Academic Event' : 'Schedule Academic Event'}
                            </h3>
                            <button
                                type="button"
                                aria-label="Close event dialog"
                                onClick={() => setShowEventModal(false)}
                                className="p-1 rounded-lg text-[var(--erp-slate)] hover:bg-slate-100 cursor-pointer"
                            >
                                <X size={16} />
                            </button>
                        </div>

                        <form onSubmit={handleSaveEvent} className="space-y-3.5">
                            <div>
                                <label className="block font-semibold text-[var(--erp-ink)] mb-1">Event / Assessment Title</label>
                                <input
                                    type="text"
                                    value={eventForm.title}
                                    onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                                    placeholder="e.g. Mid-Term Chemistry Practical Exam"
                                    className="w-full rounded-xl border border-[var(--erp-line)] px-3 py-2 text-xs text-[var(--erp-ink)] focus:outline-none focus:border-[var(--erp-indigo)] focus:ring-2 focus:ring-[var(--erp-indigo)]/15"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block font-semibold text-[var(--erp-ink)] mb-1">Event Category</label>
                                <select
                                    value={eventForm.type}
                                    onChange={(e) => setEventForm({ ...eventForm, type: e.target.value })}
                                    className="w-full rounded-xl border border-[var(--erp-line)] bg-white px-3 py-2 text-xs text-[var(--erp-ink)] focus:outline-none focus:border-[var(--erp-indigo)] focus:ring-2 focus:ring-[var(--erp-indigo)]/15"
                                >
                                    <option value="event">School & Cultural Event</option>
                                    <option value="exam">Examination / Assessment</option>
                                    <option value="holiday">School Holiday / Break</option>
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block font-semibold text-[var(--erp-ink)] mb-1">Start Date</label>
                                    <input
                                        type="date"
                                        value={eventForm.startDate}
                                        onChange={(e) => setEventForm({ ...eventForm, startDate: e.target.value })}
                                        className="w-full rounded-xl border border-[var(--erp-line)] px-3 py-2 text-xs text-[var(--erp-ink)] focus:outline-none focus:border-[var(--erp-indigo)] focus:ring-2 focus:ring-[var(--erp-indigo)]/15"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block font-semibold text-[var(--erp-ink)] mb-1">End Date</label>
                                    <input
                                        type="date"
                                        value={eventForm.endDate}
                                        onChange={(e) => setEventForm({ ...eventForm, endDate: e.target.value })}
                                        className="w-full rounded-xl border border-[var(--erp-line)] px-3 py-2 text-xs text-[var(--erp-ink)] focus:outline-none focus:border-[var(--erp-indigo)] focus:ring-2 focus:ring-[var(--erp-indigo)]/15"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block font-semibold text-[var(--erp-ink)] mb-1">Description & Guidelines</label>
                                <textarea
                                    rows={3}
                                    value={eventForm.description}
                                    onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                                    placeholder="Notes, participating classes, or holiday announcements..."
                                    className="w-full rounded-xl border border-[var(--erp-line)] px-3 py-2 text-xs text-[var(--erp-ink)] focus:outline-none focus:border-[var(--erp-indigo)] focus:ring-2 focus:ring-[var(--erp-indigo)]/15"
                                />
                            </div>

                            <div className="flex items-center justify-end gap-2 pt-3 border-t border-[var(--erp-line)]">
                                <button
                                    type="button"
                                    onClick={() => setShowEventModal(false)}
                                    className="rounded-xl border border-[var(--erp-line)] px-4 py-2 font-semibold text-[var(--erp-slate)] hover:bg-slate-50 cursor-pointer"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="rounded-xl bg-[var(--erp-indigo)] px-4 py-2 font-semibold text-white hover:bg-[var(--erp-indigo-strong)] cursor-pointer"
                                >
                                    {editingEventId ? 'Save Changes' : 'Add to Calendar'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}

export default AcademicCalendarPage
