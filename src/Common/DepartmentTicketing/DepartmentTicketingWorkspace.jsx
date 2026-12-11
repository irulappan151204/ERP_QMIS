import React, { useState, useMemo, useEffect } from 'react'
import { toast } from 'react-toastify'
import {
    LifeBuoy,
    CheckCircle2,
    Clock,
    AlertTriangle,
    Plus,
    Search,
    Filter,
    Download,
    Eye,
    ChevronRight,
    Building2,
    UserCheck,
    BarChart3,
    Layers,
    Star,
    MessageSquare,
    Check,
    X,
    Send,
    User,
    ArrowUpRight,
    Briefcase,
    ShieldAlert,
    HelpCircle,
    Calendar,
    Sparkles
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { getProfileLabel } from '../../Pages/Authentication/profileOptions'
import {
    DEPARTMENT_CONFIGS,
    getDepartmentTickets,
    raiseDepartmentTicket,
    assignTicketToStaff,
    updateTicketProgress,
    confirmTicketClosure
} from './departmentTicketingData'
import { ENTERPRISE_EMPLOYEES } from '../AttendanceAndLeave/attendanceLeaveData'

export default function DepartmentTicketingWorkspace({ defaultTab = 'overview', roleOverride = null }) {
    const { role: authRole, email: authEmail, name: authName } = useAuth()
    const activeRole = roleOverride || authRole || 'employee'
    const roleLabel = getProfileLabel(activeRole)

    // Match role to relevant department
    const userDepartment = useMemo(() => {
        if (activeRole.includes('it-support')) return 'IT Support'
        if (activeRole.includes('housekeeping')) return 'Housekeeping'
        if (activeRole.includes('maintenance')) return 'Maintenance & Electrical'
        if (activeRole.includes('transport')) return 'Transport'
        if (activeRole.includes('store') || activeRole.includes('stationery')) return 'Stores & Procurement'
        if (activeRole.includes('account')) return 'Accounts'
        if (activeRole.includes('security') || activeRole.includes('gatekeeper')) return 'Security'
        if (activeRole.includes('teacher') || activeRole.includes('coordinator') || activeRole.includes('principal')) return 'Academic'
        if (activeRole.includes('hr')) return 'HR & Admin'
        if (activeRole.includes('librarian')) return 'Library'
        return 'Academic'
    }, [activeRole])

    const isHOD = [
        'it-support-manager',
        'itsupportmanager',
        'transport-manager',
        'transportmanager',
        'stationery-store-manager',
        'stationerystoremanager',
        'gatekeeper-manager',
        'gatekeepermanager',
        'housekeeping-manager',
        'housekeepingmanager',
        'maintenance-manager',
        'maintenancemanager',
        'account-head',
        'accounthead',
        'hr',
        'coordinator',
        'director',
        'principal',
        'super-admin',
        'superadmin',
        'admin'
    ].includes(String(activeRole || '').toLowerCase())

    // State
    const [activeTab, setActiveTab] = useState(defaultTab)
    const [actionMessage, setActionMessage] = useState('')
    const [refreshKey, setRefreshKey] = useState(0)

    const notify = (msg) => {
        setActionMessage(msg)
        setTimeout(() => setActionMessage(''), 4000)
    }

    // Queries
    const allTickets = useMemo(() => {
        void refreshKey
        return getDepartmentTickets()
    }, [refreshKey])

    // Tabs
    const availableTabs = useMemo(() => {
        const tabs = [
            { id: 'overview', label: 'Helpdesk Overview', icon: BarChart3 },
            { id: 'my-tickets', label: 'My Submitted Tickets', icon: MessageSquare }
        ]

        tabs.push({ id: 'department-queue', label: `${userDepartment} Queue`, icon: LifeBuoy })
        tabs.push({ id: 'assigned-to-me', label: 'Assigned to Me', icon: UserCheck })

        return tabs
    }, [userDepartment])

    useEffect(() => {
        if (defaultTab && availableTabs.some((t) => t.id === defaultTab)) {
            setActiveTab(defaultTab)
        }
    }, [defaultTab, availableTabs])

    // KPIs
    const kpis = useMemo(() => {
        const total = allTickets.length
        const open = allTickets.filter((t) => ['Open', 'In-Progress'].includes(t.status)).length
        const breached = allTickets.filter((t) => t.isSlaBreached).length
        const awaitingConfirm = allTickets.filter((t) => t.status === 'Resolved (Awaiting Confirmation)').length
        const closed = allTickets.filter((t) => t.status === 'Closed').length

        // Average CSAT
        const ratedTickets = allTickets.filter((t) => t.requesterRating > 0)
        const avgRating = ratedTickets.length > 0
            ? (ratedTickets.reduce((acc, t) => acc + t.requesterRating, 0) / ratedTickets.length).toFixed(1)
            : '5.0'

        return {
            total,
            open,
            breached,
            awaitingConfirm,
            closed,
            avgRating
        }
    }, [allTickets])

    // ==========================================
    // MODAL STATES
    // ==========================================
    const [isRaiseModalOpen, setIsRaiseModalOpen] = useState(false)
    const [ticketFormData, setTicketFormData] = useState({
        targetDepartment: 'IT Support',
        category: 'Projector / Audio-Visual Fault',
        title: '',
        description: '',
        priority: 'High',
        location: 'Room 304, Secondary Wing',
        selectedMembers: []
    })

    const [isAssignModalOpen, setIsAssignModalOpen] = useState(false)
    const [selectedTicketForAssign, setSelectedTicketForAssign] = useState(null)
    const [assignFormData, setAssignFormData] = useState({
        assignedStaffName: 'Vikram Joshi (Senior Tech)',
        assignedStaffId: 'EMP-IT-002',
        internalNotes: 'Assigned with priority dispatch.'
    })

    const [isResolveModalOpen, setIsResolveModalOpen] = useState(false)
    const [selectedTicketForResolve, setSelectedTicketForResolve] = useState(null)
    const [resolveFormData, setResolveFormData] = useState({
        status: 'Resolved (Awaiting Confirmation)',
        resolutionRemarks: 'Component diagnosed, cable harness replaced, tested functional.'
    })

    const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false)
    const [selectedTicketForFeedback, setSelectedTicketForFeedback] = useState(null)
    const [feedbackFormData, setFeedbackFormData] = useState({
        rating: 5,
        feedback: 'Prompt and courteous resolution!'
    })

    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)
    const [selectedTicketForDetails, setSelectedTicketForDetails] = useState(null)

    // Filter states
    const [searchQuery, setSearchQuery] = useState('')
    const [deptFilter, setDeptFilter] = useState('ALL')
    const [priorityFilter, setPriorityFilter] = useState('ALL')
    const [statusFilter, setStatusFilter] = useState('ALL')

    const filteredTickets = useMemo(() => {
        return allTickets.filter((t) => {
            if (deptFilter !== 'ALL' && t.targetDepartment !== deptFilter) return false
            if (priorityFilter !== 'ALL' && t.priority !== priorityFilter) return false
            if (statusFilter !== 'ALL' && t.status !== statusFilter) return false

            if (searchQuery.trim()) {
                const q = searchQuery.toLowerCase().trim()
                const num = (t.ticketNumber || t.id || '').toLowerCase()
                const tit = (t.ticketTitle || t.title || '').toLowerCase()
                const dep = (t.targetDepartment || '').toLowerCase()
                const req = (t.requestedByName || t.raisedByName || '').toLowerCase()
                const loc = (t.location || '').toLowerCase()
                const match = `${num} ${tit} ${dep} ${req} ${loc}`
                if (!match.includes(q)) return false
            }
            return true
        })
    }, [allTickets, deptFilter, priorityFilter, statusFilter, searchQuery])

    // Department Queue specific
    const departmentQueue = useMemo(() => {
        return allTickets.filter((t) => (t.targetDepartment && t.targetDepartment.toLowerCase().includes(userDepartment.toLowerCase())) || isHOD)
    }, [allTickets, userDepartment, isHOD])

    // ==========================================
    // ACTION HANDLERS
    // ==========================================
    const handleRaiseTicketSubmit = (e) => {
        e.preventDefault()
        try {
            const result = raiseDepartmentTicket({
                raisedByEmployeeId: 'EMP-SEC-012',
                requestedById: 'EMP-SEC-012',
                raisedByName: authName || 'Sunita Verma',
                requestedByName: authName || 'Sunita Verma',
                raisedByDepartment: 'Academic - Secondary',
                requestingDepartment: 'Academic - Secondary',
                raisedByRole: activeRole,
                targetDepartment: ticketFormData.targetDepartment,
                category: ticketFormData.category,
                issueCategory: ticketFormData.category,
                priority: ticketFormData.priority,
                title: ticketFormData.title,
                ticketTitle: ticketFormData.title,
                description: ticketFormData.description,
                location: ticketFormData.location
            })
            notify(`Ticket ${result.ticketNumber || result.id} raised successfully! Routed to ${result.targetDepartment}.`)
            setIsRaiseModalOpen(false)
            setTicketFormData({
                targetDepartment: 'IT Support & Systems',
                category: 'Classroom Interactive Smartboard / Projector',
                title: '',
                description: '',
                priority: 'High',
                location: 'Room 304, Secondary Wing'
            })
            setRefreshKey((k) => k + 1)
        } catch (err) {
            toast.error(err.message || 'Failed to submit ticket')
        }
    }

    const handleAssignSubmit = (e) => {
        e.preventDefault()
        if (!selectedTicketForAssign) return
        try {
            const ticketId = selectedTicketForAssign.id || selectedTicketForAssign.ticketNumber
            assignTicketToStaff({
                ticketId,
                ticketNumber: ticketId,
                assignedStaffId: assignFormData.assignedStaffId,
                assignedToId: assignFormData.assignedStaffId,
                assignedStaffName: assignFormData.assignedStaffName,
                assignedToName: assignFormData.assignedStaffName,
                assignedByStaffName: authName || 'HOD / Manager',
                managerName: authName || 'HOD / Manager',
                notes: assignFormData.internalNotes,
                instructions: assignFormData.internalNotes
            })
            notify(`Ticket ${ticketId} assigned to ${assignFormData.assignedStaffName}!`)
            setIsAssignModalOpen(false)
            setSelectedTicketForAssign(null)
            setRefreshKey((k) => k + 1)
        } catch (err) {
            toast.error(err.message || 'Failed to assign ticket')
        }
    }

    const handleStartWork = (ticket) => {
        if (!ticket) return
        try {
            const ticketId = ticket.id || ticket.ticketNumber
            updateTicketProgress({
                ticketId,
                ticketNumber: ticketId,
                newStatus: 'In Progress',
                status: 'In Progress',
                actorName: authName || 'Technician',
                updatedByName: authName || 'Technician',
                workNotes: 'Technician commenced on-site service order.',
                notes: 'Technician commenced on-site service order.'
            })
            notify(`Ticket ${ticketId} moved to In Progress!`)
            setRefreshKey((k) => k + 1)
        } catch (err) {
            toast.error(err.message || 'Failed to update ticket progress')
        }
    }

    const handleResolveSubmit = (e) => {
        e.preventDefault()
        if (!selectedTicketForResolve) return
        try {
            const ticketId = selectedTicketForResolve.id || selectedTicketForResolve.ticketNumber
            updateTicketProgress({
                ticketId,
                ticketNumber: ticketId,
                newStatus: resolveFormData.status,
                status: resolveFormData.status,
                updatedByName: authName || 'Technician',
                actorName: authName || 'Technician',
                resolutionRemarks: resolveFormData.resolutionRemarks,
                workNotes: resolveFormData.resolutionRemarks,
                resolutionSummary: resolveFormData.resolutionRemarks
            })
            notify(`Ticket ${ticketId} resolved! Requester closure confirmation requested.`)
            setIsResolveModalOpen(false)
            setSelectedTicketForResolve(null)
            setRefreshKey((k) => k + 1)
        } catch (err) {
            toast.error(err.message || 'Failed to resolve ticket')
        }
    }

    const handleFeedbackSubmit = (e) => {
        e.preventDefault()
        if (!selectedTicketForFeedback) return
        try {
            const ticketId = selectedTicketForFeedback.id || selectedTicketForFeedback.ticketNumber
            confirmTicketClosure({
                ticketId,
                ticketNumber: ticketId,
                action: 'Confirmed & Closed',
                requesterRating: feedbackFormData.rating,
                feedbackRating: feedbackFormData.rating,
                requesterFeedback: feedbackFormData.feedback,
                feedbackComments: feedbackFormData.feedback,
                requesterName: authName || selectedTicketForFeedback.requestedByName || selectedTicketForFeedback.raisedByName || 'Requester'
            })
            notify(`Ticket ${ticketId} closed with ${feedbackFormData.rating} rating!`)
            setIsFeedbackModalOpen(false)
            setSelectedTicketForFeedback(null)
            setRefreshKey((k) => k + 1)
        } catch (err) {
            toast.error(err.message || 'Failed to submit feedback')
        }
    }

    return (
        <div className='space-y-6 p-4 md:p-6'>
            {/* Feedback Alert Toast */}
            {actionMessage && (
                <div className='flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-semibold text-emerald-800 shadow-2xs'>
                    <CheckCircle2 size={16} className='text-emerald-600 shrink-0' />
                    <span>{actionMessage}</span>
                </div>
            )}

            {/* Header: Title, Role Badge, Primary Action */}
            <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
                <div className='flex items-center gap-3'>
                    <div className='p-2.5 rounded-2xl bg-[#EEF2FF] text-[var(--erp-indigo)] border border-[#C7D2FE] shadow-2xs'>
                        <LifeBuoy size={22} />
                    </div>
                    <div>
                        <div className='flex items-center gap-2'>
                            <h1 className='text-2xl font-bold tracking-tight text-slate-900'>
                                Department Ticketing & Service Desk
                            </h1>
                            <span className='rounded-full bg-[#EEF2FF] px-2.5 py-0.5 text-xs font-semibold text-[var(--erp-indigo)] border border-[#C7D2FE]'>
                                {roleLabel} • {userDepartment}
                            </span>
                        </div>
                        <p className='text-xs text-slate-500 mt-0.5'>
                            Inter-department service desk: dynamic ticket routing across 11 departments, automated SLA countdowns, and 5-star closure verification.
                        </p>
                    </div>
                </div>

                <div className='flex items-center gap-2.5'>
                    <button
                        onClick={() => setIsRaiseModalOpen(true)}
                        className='inline-flex items-center gap-1.5 rounded-xl bg-[var(--erp-indigo)] px-3.5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[var(--erp-indigo-strong)] transition'
                    >
                        <Plus size={14} /> Raise Department Ticket
                    </button>
                </div>
            </div>

            {/* Navigation Tabs Bar */}
            <div className='border-b border-slate-200/80 pb-px'>
                <div className='flex items-center gap-2 overflow-x-auto scrollbar-none'>
                    {availableTabs.map((tab) => {
                        const Icon = tab.icon
                        const isActive = activeTab === tab.id
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-xs font-semibold transition whitespace-nowrap ${
                                    isActive
                                        ? 'border-[var(--erp-indigo)] text-[var(--erp-indigo)]'
                                        : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
                                }`}
                            >
                                <Icon size={14} className={isActive ? 'text-[var(--erp-indigo)]' : 'text-slate-500'} />
                                <span>{tab.label}</span>
                                {tab.id === 'department-queue' && kpis.open > 0 && (
                                    <span className='rounded-full bg-[#EEF2FF] text-[var(--erp-indigo)] text-xs font-bold px-1.5 py-0.2'>
                                        {departmentQueue.filter((t) => t.status !== 'Closed').length}
                                    </span>
                                )}
                            </button>
                        )
                    })}
                </div>
            </div>

            {/* ========================================================================= */}
            {/* TAB 1: OVERVIEW                                                           */}
            {/* ========================================================================= */}
            {activeTab === 'overview' && (
                <div className='space-y-6'>
                    {/* KPI Cards */}
                    <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5'>
                        <div className='rounded-[1.25rem] border border-[#C7D2FE] bg-[#EEF2FF]/60 p-4 shadow-2xs'>
                            <div className='flex items-center justify-between'>
                                <span className='text-xs font-semibold text-slate-600'>Total Helpdesk Tickets</span>
                                <LifeBuoy size={16} className='text-[var(--erp-indigo)]' />
                            </div>
                            <div className='mt-2 flex items-baseline gap-2'>
                                <span className='text-2xl font-bold text-slate-900'>{kpis.total}</span>
                                <span className='text-xs font-medium text-[var(--erp-indigo)]'>Across All 11 Depts</span>
                            </div>
                        </div>

                        <div className='rounded-[1.25rem] border border-amber-100 bg-amber-50/50 p-4 shadow-2xs'>
                            <div className='flex items-center justify-between'>
                                <span className='text-xs font-semibold text-slate-600'>Active / In-Progress</span>
                                <Clock size={16} className='text-amber-600' />
                            </div>
                            <div className='mt-2 flex items-baseline gap-2'>
                                <span className='text-2xl font-bold text-amber-700'>{kpis.open}</span>
                                <span className='text-xs font-medium text-amber-800'>Being Serviced</span>
                            </div>
                        </div>

                        <div className='rounded-[1.25rem] border border-rose-100 bg-rose-50/50 p-4 shadow-2xs'>
                            <div className='flex items-center justify-between'>
                                <span className='text-xs font-semibold text-slate-600'>Escalated / Overdue</span>
                                <AlertTriangle size={16} className='text-rose-600' />
                            </div>
                            <div className='mt-2 flex items-baseline gap-2'>
                                <span className='text-2xl font-bold text-rose-600'>{kpis.breached}</span>
                                <span className='text-xs font-medium text-rose-700'>Escalation Triggered</span>
                            </div>
                        </div>

                        <div className='rounded-[1.25rem] border border-[#C7D2FE] bg-[#EEF2FF]/50 p-4 shadow-2xs'>
                            <div className='flex items-center justify-between'>
                                <span className='text-xs font-semibold text-slate-600'>Awaiting Requester Sign-off</span>
                                <UserCheck size={16} className='text-[var(--erp-indigo)]' />
                            </div>
                            <div className='mt-2 flex items-baseline gap-2'>
                                <span className='text-2xl font-bold text-[var(--erp-indigo)]'>{kpis.awaitingConfirm}</span>
                                <span className='text-xs font-medium text-[var(--erp-indigo)]'>Feedback Due</span>
                            </div>
                        </div>

                        <div className='rounded-[1.25rem] border border-emerald-100 bg-emerald-50/50 p-4 shadow-2xs'>
                            <div className='flex items-center justify-between'>
                                <span className='text-xs font-semibold text-slate-600'>Avg Requester Rating</span>
                                <Star size={16} className='text-amber-500 fill-amber-400' />
                            </div>
                            <div className='mt-2 flex items-baseline gap-2'>
                                <span className='text-2xl font-bold text-emerald-700'>{kpis.avgRating} </span>
                                <span className='text-xs font-medium text-emerald-800'>{kpis.closed} Closed</span>
                            </div>
                        </div>
                    </div>

                    {/* Department Directory Routing Cards */}
                    <div className='space-y-3'>
                        <h3 className='text-sm font-semibold text-slate-900'>11 Integrated Department Helpdesks</h3>
                        <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3'>
                            {DEPARTMENT_CONFIGS.slice(0, 6).map((dept) => {
                                const deptTickets = allTickets.filter((t) => t.targetDepartment === dept.name)
                                const openCount = deptTickets.filter((t) => t.status !== 'Closed').length
                                return (
                                    <div
                                        key={dept.id}
                                        onClick={() => {
                                            setTicketFormData((prev) => ({ ...prev, targetDepartment: dept.name, category: dept.categories[0] }))
                                            setIsRaiseModalOpen(true)
                                        }}
                                        className='rounded-xl border border-slate-200/80 bg-white p-3 hover:border-[var(--erp-indigo)] hover:shadow-xs cursor-pointer transition text-xs space-y-1'
                                    >
                                        <div className='font-bold text-slate-900 truncate'>{dept.name}</div>
                                        <div className='text-slate-500 text-xs'>Head: {dept.headOfDepartment}</div>
                                        <div className='flex items-center justify-between pt-1 border-t border-slate-100 text-xs'>
                                            <span className='text-[var(--erp-indigo)] font-bold'>Target: {dept.slaHours}h</span>
                                            <span className='font-semibold text-slate-600'>{openCount} active</span>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    {/* Active Queue Snapshot Table */}
                    <div className='rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs'>
                        <div className='flex items-center justify-between mb-4 border-b border-slate-100 pb-3'>
                            <div>
                                <h3 className='text-sm font-semibold text-slate-900'>Live Service Desk Operations Queue</h3>
                                <p className='text-xs text-slate-500'>Prioritized operational tasks with dynamic resolution countdown timers</p>
                            </div>
                            <button
                                onClick={() => setActiveTab('department-queue')}
                                className='text-xs font-semibold text-[var(--erp-indigo)] hover:text-[var(--erp-indigo)]'
                            >
                                View My Department Queue →
                            </button>
                        </div>

                        <div className='overflow-x-auto'>
                            <table className='w-full text-left text-xs tabular-nums'>
                                <thead>
                                    <tr className='border-b border-slate-100 text-xs font-semibold uppercase tracking-wider text-slate-500'>
                                        <th className='py-2.5 px-3'>Ticket #</th>
                                        <th className='py-2.5 px-3'>Subject & Location</th>
                                        <th className='py-2.5 px-3'>Target Dept</th>
                                        <th className='py-2.5 px-3'>Priority</th>
                                        <th className='py-2.5 px-3'>Assigned Tech</th>
                                        <th className='py-2.5 px-3'>Resolution Target</th>
                                        <th className='py-2.5 px-3 text-center'>Status</th>
                                        <th className='py-2.5 px-3 text-right'>Action</th>
                                    </tr>
                                </thead>
                                <tbody className='divide-y divide-slate-100 text-slate-700'>
                                    {allTickets.slice(0, 8).map((t) => (
                                        <tr key={t.ticketNumber || t.id} className='hover:bg-slate-50/70'>
                                            <td className='py-2.5 px-3 font-mono font-bold text-slate-900'>{t.ticketNumber || t.id}</td>
                                            <td className='py-2.5 px-3'>
                                                <div className='font-semibold text-slate-900'>{t.ticketTitle || t.title}</div>
                                                <div className='text-xs text-slate-500'>{t.location} • By {t.requestedByName || t.raisedByName}</div>
                                            </td>
                                            <td className='py-2.5 px-3 font-medium text-slate-800'>{t.targetDepartment}</td>
                                            <td className='py-2.5 px-3'>
                                                <span className={`rounded px-1.5 py-0.5 text-xs font-bold ${
                                                    t.priority === 'Critical'
                                                        ? 'bg-rose-100 text-rose-800'
                                                        : t.priority === 'High'
                                                        ? 'bg-amber-100 text-amber-800'
                                                        : t.priority === 'Medium'
                                                        ? 'bg-[#EEF2FF] text-[var(--erp-indigo)]'
                                                        : 'bg-slate-100 text-slate-600'
                                                }`}>
                                                    {t.priority}
                                                </span>
                                            </td>
                                            <td className='py-2.5 px-3 text-slate-600 font-medium'>{t.assignedToName || t.assignedStaffName || 'Unassigned'}</td>
                                            <td className='py-2.5 px-3'>
                                                <span className={`font-mono text-xs font-semibold ${
                                                    t.isSlaBreached ? 'text-rose-600 font-bold' : 'text-slate-600'
                                                }`}>
                                                    {t.slaHours}h target
                                                </span>
                                            </td>
                                            <td className='py-2.5 px-3 text-center'>
                                                <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                                                    t.status === 'Closed' || t.status === 'Confirmed & Closed'
                                                        ? 'bg-emerald-50 text-emerald-700'
                                                        : t.status === 'Resolved' || t.status === 'Resolved (Awaiting Confirmation)'
                                                        ? 'bg-[#EEF2FF] text-[var(--erp-indigo)]'
                                                        : t.status === 'In Progress' || t.status === 'In-Progress'
                                                        ? 'bg-[#EEF2FF] text-[var(--erp-indigo)]'
                                                        : t.status === 'Assigned'
                                                        ? 'bg-[#EEF2FF] text-[var(--erp-indigo)]'
                                                        : 'bg-amber-50 text-amber-700'
                                                }`}>
                                                    {t.status}
                                                </span>
                                            </td>
                                            <td className='py-2.5 px-3 text-right'>
                                                <div className='flex items-center justify-end gap-1.5'>
                                                    <button
                                                        onClick={() => {
                                                            setSelectedTicketForDetails(t)
                                                            setIsDetailsModalOpen(true)
                                                        }}
                                                        className='rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50'
                                                        title='View Details & Timeline'
                                                    >
                                                        <Eye size={12} className='inline mr-0.5' /> View
                                                    </button>
                                                    {(t.status === 'Open' || t.status === 'Submitted') && (
                                                        <button
                                                            onClick={() => {
                                                                setSelectedTicketForAssign(t)
                                                                setIsAssignModalOpen(true)
                                                            }}
                                                            className='rounded-lg bg-[#EEF2FF] px-2 py-1 text-xs font-semibold text-[var(--erp-indigo)] hover:bg-[#EEF2FF]'
                                                        >
                                                            Assign
                                                        </button>
                                                    )}
                                                    {t.status === 'Assigned' && (
                                                        <button
                                                            onClick={() => handleStartWork(t)}
                                                            className='rounded-lg bg-amber-500 px-2 py-1 text-xs font-semibold text-white hover:bg-amber-600'
                                                        >
                                                            Start
                                                        </button>
                                                    )}
                                                    {(t.status === 'In-Progress' || t.status === 'In Progress' || t.status === 'Assigned') && (
                                                        <button
                                                            onClick={() => {
                                                                setSelectedTicketForResolve(t)
                                                                setIsResolveModalOpen(true)
                                                            }}
                                                            className='rounded-lg bg-emerald-600 px-2 py-1 text-xs font-semibold text-white hover:bg-emerald-700'
                                                        >
                                                            Resolve
                                                        </button>
                                                    )}
                                                    {(t.status === 'Resolved' || t.status === 'Resolved (Awaiting Confirmation)') && (
                                                        <button
                                                            onClick={() => {
                                                                setSelectedTicketForFeedback(t)
                                                                setIsFeedbackModalOpen(true)
                                                            }}
                                                            className='rounded-lg bg-amber-500 px-2 py-1 text-xs font-semibold text-white hover:bg-amber-600'
                                                        >
                                                            Rate & Close </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* ========================================================================= */}
            {/* TAB 2: MY SUBMITTED TICKETS                                               */}
            {/* ========================================================================= */}
            {activeTab === 'my-tickets' && (
                <div className='space-y-4'>
                    <div className='flex items-center justify-between'>
                        <div>
                            <h2 className='text-sm font-semibold text-slate-900'>My Department Service Requests</h2>
                            <p className='text-xs text-slate-500'>
                                Track status, view technician notes, and confirm ticket resolutions.
                            </p>
                        </div>
                        <button
                            onClick={() => setIsRaiseModalOpen(true)}
                            className='inline-flex items-center gap-1.5 rounded-xl bg-[var(--erp-indigo)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--erp-indigo-strong)]'
                        >
                            <Plus size={14} /> Raise Ticket
                        </button>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        {allTickets.map((t) => (
                            <div key={t.ticketNumber || t.id} className='rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs space-y-3'>
                                <div className='flex items-center justify-between'>
                                    <div>
                                        <span className='font-mono text-xs font-bold text-slate-900'>{t.ticketNumber || t.id}</span>
                                        <h4 className='text-sm font-bold text-slate-900'>{t.ticketTitle || t.title}</h4>
                                        <p className='text-xs text-slate-500'>Target: <b>{t.targetDepartment}</b> • Category: {t.issueCategory || t.category}</p>
                                    </div>
                                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                                        t.status === 'Closed' || t.status === 'Confirmed & Closed'
                                            ? 'bg-emerald-50 text-emerald-700'
                                            : t.status === 'Resolved' || t.status === 'Resolved (Awaiting Confirmation)'
                                            ? 'bg-[#EEF2FF] text-[var(--erp-indigo)]'
                                            : t.status === 'In Progress' || t.status === 'In-Progress'
                                            ? 'bg-[#EEF2FF] text-[var(--erp-indigo)]'
                                            : t.status === 'Assigned'
                                            ? 'bg-[#EEF2FF] text-[var(--erp-indigo)]'
                                            : 'bg-amber-50 text-amber-700'
                                    }`}>
                                        {t.status}
                                    </span>
                                </div>

                                <div className='rounded-xl border border-slate-100 bg-slate-50/50 p-3 text-xs space-y-1.5'>
                                    <div><b>Location:</b> {t.location}</div>
                                    <div><b>Description:</b> {t.description}</div>
                                    <div><b>Assigned Staff:</b> {t.assignedToName || t.assignedStaffName || 'Pending Assignment'}</div>
                                    {(t.resolutionSummary || t.resolutionRemarks) && (
                                        <div className='pt-1 text-emerald-800 font-medium'>
                                            <b>Resolution:</b> {t.resolutionSummary || t.resolutionRemarks}
                                        </div>
                                    )}
                                    {(t.requesterRating > 0 || t.requesterFeedback?.rating > 0) && (
                                        <div className='flex items-center gap-1 text-amber-600 font-bold pt-1'>
                                            <span>Rating:</span>
                                            {`${t.requesterRating || t.requesterFeedback?.rating || 5}/5`}
                                            <span className='text-slate-500 font-normal'>- "{typeof t.requesterFeedback === 'string' ? t.requesterFeedback : t.requesterFeedback?.comments || t.requesterFeedback?.feedback || ''}"</span>
                                        </div>
                                    )}
                                </div>

                                <div className='flex items-center justify-between pt-1'>
                                    <button
                                        onClick={() => {
                                            setSelectedTicketForDetails(t)
                                            setIsDetailsModalOpen(true)
                                        }}
                                        className='inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50'
                                    >
                                        <Eye size={13} /> View Timeline
                                    </button>
                                    {(t.status === 'Resolved' || t.status === 'Resolved (Awaiting Confirmation)') && (
                                        <button
                                            onClick={() => {
                                                setSelectedTicketForFeedback(t)
                                                setIsFeedbackModalOpen(true)
                                            }}
                                            className='rounded-xl bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-600'
                                        >
                                            Confirm Resolution & Rate </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* ========================================================================= */}
            {/* TAB 3: DEPARTMENT QUEUE                                                   */}
            {/* ========================================================================= */}
            {activeTab === 'department-queue' && (
                <div className='space-y-4'>
                    <div className='rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-3'>
                        <div>
                            <h3 className='text-sm font-semibold text-slate-900'>{userDepartment} Incoming Service Queue</h3>
                            <p className='text-xs text-slate-500'>Service tickets dispatched by teachers, admin, and staff</p>
                        </div>
                        <div className='flex items-center gap-2'>
                            <select
                                value={priorityFilter}
                                onChange={(e) => setPriorityFilter(e.target.value)}
                                className='rounded-xl border border-slate-200 px-3 py-1.5 text-xs'
                            >
                                <option value='ALL'>All Priorities</option>
                                <option value='Critical'>Critical</option>
                                <option value='High'>High</option>
                                <option value='Medium'>Medium</option>
                            </select>
                        </div>
                    </div>

                    <div className='rounded-2xl border border-slate-200/80 bg-white shadow-xs overflow-hidden'>
                        <div className='overflow-x-auto'>
                            <table className='w-full text-left text-xs tabular-nums'>
                                <thead>
                                    <tr className='border-b border-slate-100 bg-slate-50/50 text-xs font-semibold uppercase tracking-wider text-slate-500'>
                                        <th className='py-3 px-4'>Ticket Number</th>
                                        <th className='py-3 px-4'>Requester & Dept</th>
                                        <th className='py-3 px-4'>Issue Description</th>
                                        <th className='py-3 px-4'>Location</th>
                                        <th className='py-3 px-4'>Priority</th>
                                        <th className='py-3 px-4'>Assigned Technician</th>
                                        <th className='py-3 px-4 text-center'>Status</th>
                                        <th className='py-3 px-4 text-right'>Action</th>
                                    </tr>
                                </thead>
                                <tbody className='divide-y divide-slate-100 text-slate-700'>
                                    {departmentQueue.map((t) => (
                                        <tr key={t.ticketNumber || t.id} className='hover:bg-slate-50/70'>
                                            <td className='py-3 px-4 font-mono font-bold text-slate-900'>
                                                {t.ticketNumber || t.id}
                                            </td>
                                            <td className='py-3 px-4'>
                                                <div className='font-semibold text-slate-900'>{t.requestedByName || t.raisedByName || 'Staff Member'}</div>
                                                <div className='text-xs text-slate-500'>{t.requestingDepartment || t.raisedByDepartment || 'Academics'}</div>
                                            </td>
                                            <td className='py-3 px-4'>
                                                <div className='font-semibold text-slate-900'>{t.ticketTitle || t.title}</div>
                                                <div className='text-xs text-slate-500 line-clamp-2'>{t.description}</div>
                                            </td>
                                            <td className='py-3 px-4 text-slate-600'>{t.location}</td>
                                            <td className='py-3 px-4'>
                                                <span className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-bold ${
                                                    t.priority === 'Critical'
                                                        ? 'bg-rose-100 text-rose-800'
                                                        : t.priority === 'High'
                                                        ? 'bg-amber-100 text-amber-800'
                                                        : t.priority === 'Medium'
                                                        ? 'bg-[#EEF2FF] text-[var(--erp-indigo)]'
                                                        : 'bg-slate-100 text-slate-700'
                                                }`}>
                                                    {t.priority}
                                                </span>
                                            </td>
                                            <td className='py-3 px-4 font-medium text-slate-900'>
                                                {t.assignedToName || t.assignedStaffName || 'Unassigned'}
                                            </td>
                                            <td className='py-3 px-4 text-center'>
                                                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${
                                                    t.status === 'Closed' || t.status === 'Confirmed & Closed'
                                                        ? 'bg-emerald-100 text-emerald-800'
                                                        : t.status === 'Resolved' || t.status === 'Resolved (Awaiting Confirmation)'
                                                        ? 'bg-[#EEF2FF] text-[var(--erp-indigo)]'
                                                        : t.status === 'In Progress' || t.status === 'In-Progress'
                                                        ? 'bg-amber-100 text-amber-800'
                                                        : t.status === 'Assigned'
                                                        ? 'bg-[#EEF2FF] text-[var(--erp-indigo)]'
                                                        : 'bg-[#EEF2FF] text-[var(--erp-indigo)]'
                                                }`}>
                                                    {t.status}
                                                </span>
                                            </td>
                                            <td className='py-3 px-4 text-right'>
                                                <div className='flex items-center justify-end gap-1.5 flex-wrap'>
                                                    <button
                                                        onClick={() => {
                                                            setSelectedTicketForDetails(t)
                                                            setIsDetailsModalOpen(true)
                                                        }}
                                                        className='inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-2xs'
                                                        title='View Details & Timeline'
                                                    >
                                                        <Eye size={12} className='text-slate-500' />
                                                        <span>Details</span>
                                                    </button>

                                                    {(t.status === 'Open' || t.status === 'Submitted' || (!t.assignedToName && !t.assignedStaffName) || t.assignedToName === 'Unassigned') && (
                                                        <button
                                                            onClick={() => {
                                                                setSelectedTicketForAssign(t)
                                                                setIsAssignModalOpen(true)
                                                            }}
                                                            className='inline-flex items-center gap-1 rounded-lg bg-[var(--erp-indigo)] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[var(--erp-indigo-strong)] shadow-2xs'
                                                        >
                                                            <UserCheck size={12} />
                                                            <span>Assign Staff</span>
                                                        </button>
                                                    )}

                                                    {t.status === 'Assigned' && (
                                                        <>
                                                            <button
                                                                onClick={() => handleStartWork(t)}
                                                                className='inline-flex items-center gap-1 rounded-lg bg-amber-500 px-2.5 py-1 text-xs font-semibold text-white hover:bg-amber-600 shadow-2xs'
                                                            >
                                                                <Clock size={12} />
                                                                <span>Start Work</span>
                                                            </button>
                                                            <button
                                                                onClick={() => {
                                                                    setSelectedTicketForResolve(t)
                                                                    setIsResolveModalOpen(true)
                                                                }}
                                                                className='inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-700 shadow-2xs'
                                                            >
                                                                <CheckCircle2 size={12} />
                                                                <span>Resolve</span>
                                                            </button>
                                                        </>
                                                    )}

                                                    {(t.status === 'In Progress' || t.status === 'In-Progress') && (
                                                        <button
                                                            onClick={() => {
                                                                setSelectedTicketForResolve(t)
                                                                setIsResolveModalOpen(true)
                                                            }}
                                                            className='inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-700 shadow-2xs'
                                                        >
                                                            <CheckCircle2 size={12} />
                                                            <span>Resolve</span>
                                                        </button>
                                                    )}

                                                    {(t.status === 'Resolved' || t.status === 'Resolved (Awaiting Confirmation)') && (
                                                        <button
                                                            onClick={() => {
                                                                setSelectedTicketForFeedback(t)
                                                                setIsFeedbackModalOpen(true)
                                                            }}
                                                            className='inline-flex items-center gap-1 rounded-lg bg-[var(--erp-indigo)] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[var(--erp-indigo-strong)] shadow-2xs'
                                                        >
                                                            <Star size={12} />
                                                            <span>Sign-off / Close</span>
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* ========================================================================= */}
            {/* TAB 4: ASSIGNED TO ME                                                     */}
            {/* ========================================================================= */}
            {activeTab === 'assigned-to-me' && (
                <div className='space-y-4'>
                    <div className='flex items-center justify-between'>
                        <div>
                            <h2 className='text-sm font-semibold text-slate-900'>My Active Work Orders</h2>
                            <p className='text-xs text-slate-500'>Tickets assigned directly to your operational roster</p>
                        </div>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        {allTickets.filter((t) => (t.assignedToName && t.assignedToName !== 'Unassigned') || (t.assignedStaffName && t.assignedStaffName !== 'Unassigned')).map((t) => (
                            <div key={t.ticketNumber || t.id} className='rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs space-y-3'>
                                <div className='flex items-center justify-between'>
                                    <div>
                                        <span className='font-mono text-xs font-bold text-slate-900'>{t.ticketNumber || t.id}</span>
                                        <h4 className='text-sm font-bold text-slate-900'>{t.ticketTitle || t.title}</h4>
                                    </div>
                                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                                        t.status === 'Closed' || t.status === 'Confirmed & Closed'
                                            ? 'bg-emerald-50 text-emerald-700'
                                            : t.status === 'Resolved' || t.status === 'Resolved (Awaiting Confirmation)'
                                            ? 'bg-[#EEF2FF] text-[var(--erp-indigo)]'
                                            : t.status === 'In Progress' || t.status === 'In-Progress'
                                            ? 'bg-[#EEF2FF] text-[var(--erp-indigo)]'
                                            : 'bg-[#EEF2FF] text-[var(--erp-indigo)]'
                                    }`}>
                                        {t.status}
                                    </span>
                                </div>

                                <div className='rounded-xl border border-slate-100 bg-slate-50/50 p-3 text-xs space-y-1'>
                                    <div><b>Requester:</b> {t.requestedByName || t.raisedByName} ({t.requestingDepartment || t.raisedByDepartment})</div>
                                    <div><b>Location:</b> {t.location}</div>
                                    <div><b>Priority:</b> {t.priority}</div>
                                    <div><b>Issue:</b> {t.description}</div>
                                </div>

                                <div className='flex items-center justify-between pt-1'>
                                    <button
                                        onClick={() => {
                                            setSelectedTicketForDetails(t)
                                            setIsDetailsModalOpen(true)
                                        }}
                                        className='inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50'
                                    >
                                        <Eye size={13} /> View Timeline
                                    </button>
                                    <div className='flex items-center gap-2'>
                                        {t.status === 'Assigned' && (
                                            <button
                                                onClick={() => handleStartWork(t)}
                                                className='rounded-xl bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-600'
                                            >
                                                Start Work
                                            </button>
                                        )}
                                        {t.status !== 'Closed' && t.status !== 'Confirmed & Closed' && (
                                            <button
                                                onClick={() => {
                                                    setSelectedTicketForResolve(t)
                                                    setIsResolveModalOpen(true)
                                                }}
                                                className='rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700'
                                            >
                                                Mark as Resolved
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* ========================================================================= */}
            {/* MODAL: RAISE TICKET                                                       */}
            {/* ========================================================================= */}
            {isRaiseModalOpen && (
                <div role='dialog' aria-modal='true' className='fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs overflow-y-auto'>
                    <div className='w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl space-y-4 max-h-[90vh] overflow-y-auto'>
                        <div className='flex items-center justify-between border-b border-slate-100 pb-3'>
                            <h3 className='text-base font-bold text-slate-900'>Raise Department Service Ticket</h3>
                            <button onClick={() => setIsRaiseModalOpen(false)} className='text-slate-500 hover:text-slate-600'>
                                <X size={18} />
                            </button>
                        </div>

                        <form onSubmit={handleRaiseTicketSubmit} className='space-y-3 text-xs'>
                            <div className='grid grid-cols-2 gap-3'>
                                <div>
                                    <label className='font-semibold text-slate-700 mb-1 block'>Target Department</label>
                                    <select
                                        value={ticketFormData.targetDepartment}
                                        onChange={(e) => setTicketFormData({ ...ticketFormData, targetDepartment: e.target.value })}
                                        className='w-full rounded-xl border border-slate-200 p-2 focus:border-[var(--erp-indigo)] focus:outline-hidden'
                                    >
                                        {DEPARTMENT_CONFIGS.map((d) => (
                                            <option key={d.code || d.name} value={d.name}>
                                                {d.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className='font-semibold text-slate-700 mb-1 block'>Priority Level</label>
                                    <select
                                        value={ticketFormData.priority}
                                        onChange={(e) => setTicketFormData({ ...ticketFormData, priority: e.target.value })}
                                        className='w-full rounded-xl border border-slate-200 p-2'
                                    >
                                        <option value='Low'>Low Priority</option>
                                        <option value='Medium'>Medium Priority</option>
                                        <option value='High'>High Priority</option>
                                        <option value='Critical'>Critical (Urgent Classroom/Facility Impact)</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className='font-semibold text-slate-700 mb-1 block'>Specific Campus Location / Room</label>
                                <input
                                    type='text'
                                    placeholder='e.g., Room 302, Senior Wing, Block B'
                                    value={ticketFormData.location}
                                    onChange={(e) => setTicketFormData({ ...ticketFormData, location: e.target.value })}
                                    className='w-full rounded-xl border border-slate-200 p-2'
                                    required
                                />
                            </div>

                            {/* Multi-Member Selection */}
                            <div>
                                <label className='font-semibold text-slate-700 mb-1 flex items-center justify-between'>
                                    <span>Select Affected / Involved Members</span>
                                    <span className='text-xs text-slate-500 font-normal'>Multi-member selection</span>
                                </label>

                                {/* Selected Member Chips */}
                                {ticketFormData.selectedMembers?.length > 0 && (
                                    <div className='flex flex-wrap gap-1.5 mb-2 p-2 rounded-xl bg-slate-50 border border-slate-200/80'>
                                        {ticketFormData.selectedMembers.map((member) => (
                                            <span
                                                key={member}
                                                className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#EEF2FF] text-[var(--erp-indigo)] text-xs font-semibold border border-[#C7D2FE]'
                                            >
                                                <User size={12} />
                                                <span>{member}</span>
                                                <button
                                                    type='button'
                                                    onClick={() =>
                                                        setTicketFormData({
                                                            ...ticketFormData,
                                                            selectedMembers: ticketFormData.selectedMembers.filter((m) => m !== member)
                                                        })
                                                    }
                                                    className='hover:text-[var(--erp-indigo-strong)] transition'
                                                >
                                                    <X size={12} />
                                                </button>
                                            </span>
                                        ))}
                                    </div>
                                )}

                                {/* Member Dropdown Picker */}
                                <div className='flex gap-2'>
                                    <select
                                        onChange={(e) => {
                                            const val = e.target.value
                                            if (val && !ticketFormData.selectedMembers?.includes(val)) {
                                                setTicketFormData({
                                                    ...ticketFormData,
                                                    selectedMembers: [...(ticketFormData.selectedMembers || []), val]
                                                })
                                            }
                                            e.target.value = ''
                                        }}
                                        defaultValue=''
                                        className='w-full rounded-xl border border-slate-200 p-2 text-slate-700 font-medium'
                                    >
                                        <option value='' disabled>+ Add staff or team member...</option>
                                        {ENTERPRISE_EMPLOYEES.map((emp) => (
                                            <option
                                                key={emp.id}
                                                value={`${emp.name} (${emp.designation})`}
                                                disabled={ticketFormData.selectedMembers?.includes(`${emp.name} (${emp.designation})`)}
                                            >
                                                {emp.name} — {emp.designation} [{emp.department}]
                                            </option>
                                        ))}
                                    </select>
                                    {ticketFormData.selectedMembers?.length > 0 && (
                                        <button
                                            type='button'
                                            onClick={() => setTicketFormData({ ...ticketFormData, selectedMembers: [] })}
                                            className='shrink-0 px-2.5 py-1 text-slate-500 hover:text-slate-800 text-xs font-semibold'
                                        >
                                            Clear
                                        </button>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className='font-semibold text-slate-700 mb-1 block'>Ticket Title / Brief Subject</label>
                                <input
                                    type='text'
                                    placeholder='e.g., Projector ceiling mount HDMI signal intermittent'
                                    value={ticketFormData.title}
                                    onChange={(e) => setTicketFormData({ ...ticketFormData, title: e.target.value })}
                                    className='w-full rounded-xl border border-slate-200 p-2'
                                    required
                                />
                            </div>

                            <div>
                                <label className='font-semibold text-slate-700 mb-1 block'>Detailed Issue Description</label>
                                <textarea
                                    rows={3}
                                    placeholder='Describe symptoms, steps to reproduce, or urgent requirements...'
                                    value={ticketFormData.description}
                                    onChange={(e) => setTicketFormData({ ...ticketFormData, description: e.target.value })}
                                    className='w-full rounded-xl border border-slate-200 p-2'
                                    required
                                />
                            </div>

                            <div className='flex justify-end gap-2 pt-2 border-t border-slate-100'>
                                <button
                                    type='button'
                                    onClick={() => setIsRaiseModalOpen(false)}
                                    className='rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600 hover:bg-slate-50'
                                >
                                    Cancel
                                </button>
                                <button
                                    type='submit'
                                    className='rounded-xl bg-[var(--erp-indigo)] px-4 py-2 font-semibold text-white hover:bg-[var(--erp-indigo-strong)]'
                                >
                                    Dispatch Ticket
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* ========================================================================= */}
            {/* MODAL: ASSIGN TICKET                                                      */}
            {/* ========================================================================= */}
            {isAssignModalOpen && selectedTicketForAssign && (
                <div role='dialog' aria-modal='true' className='fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs overflow-y-auto'>
                    <div className='w-full max-w-md rounded-2xl bg-white p-6 shadow-xl space-y-4'>
                        <div className='flex items-center justify-between border-b border-slate-100 pb-3'>
                            <h3 className='text-base font-bold text-slate-900'>Assign Staff Technician</h3>
                            <button onClick={() => setIsAssignModalOpen(false)} className='text-slate-500 hover:text-slate-600'>
                                <X size={18} />
                            </button>
                        </div>

                        <form onSubmit={handleAssignSubmit} className='space-y-3 text-xs'>
                            <div className='p-3 rounded-xl bg-slate-50 border border-slate-100'>
                                <div className='font-mono font-bold text-slate-900'>{selectedTicketForAssign.ticketNumber || selectedTicketForAssign.id}</div>
                                <div className='text-slate-800 font-semibold'>{selectedTicketForAssign.ticketTitle || selectedTicketForAssign.title}</div>
                                <div className='text-slate-500 text-xs'>{selectedTicketForAssign.location}</div>
                            </div>

                            <div>
                                <label className='font-semibold text-slate-700 mb-1 block'>Assign Technician / Staff Member</label>
                                <input
                                    type='text'
                                    value={assignFormData.assignedStaffName}
                                    onChange={(e) => setAssignFormData({ ...assignFormData, assignedStaffName: e.target.value })}
                                    className='w-full rounded-xl border border-slate-200 p-2'
                                    required
                                />
                            </div>

                            <div>
                                <label className='font-semibold text-slate-700 mb-1 block'>Manager Dispatch Notes</label>
                                <input
                                    type='text'
                                    value={assignFormData.internalNotes}
                                    onChange={(e) => setAssignFormData({ ...assignFormData, internalNotes: e.target.value })}
                                    className='w-full rounded-xl border border-slate-200 p-2'
                                />
                            </div>

                            <div className='flex justify-end gap-2 pt-2 border-t border-slate-100'>
                                <button
                                    type='button'
                                    onClick={() => setIsAssignModalOpen(false)}
                                    className='rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600 hover:bg-slate-50'
                                >
                                    Cancel
                                </button>
                                <button
                                    type='submit'
                                    className='rounded-xl bg-[var(--erp-indigo)] px-4 py-2 font-semibold text-white hover:bg-[var(--erp-indigo-strong)]'
                                >
                                    Confirm Assignment
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* ========================================================================= */}
            {/* MODAL: RESOLVE TICKET                                                     */}
            {/* ========================================================================= */}
            {isResolveModalOpen && selectedTicketForResolve && (
                <div role='dialog' aria-modal='true' className='fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs overflow-y-auto'>
                    <div className='w-full max-w-md rounded-2xl bg-white p-6 shadow-xl space-y-4'>
                        <div className='flex items-center justify-between border-b border-slate-100 pb-3'>
                            <h3 className='text-base font-bold text-slate-900'>Log Ticket Resolution</h3>
                            <button onClick={() => setIsResolveModalOpen(false)} className='text-slate-500 hover:text-slate-600'>
                                <X size={18} />
                            </button>
                        </div>

                        <form onSubmit={handleResolveSubmit} className='space-y-3 text-xs'>
                            <div className='p-3 rounded-xl bg-slate-50 border border-slate-100'>
                                <div className='font-mono font-bold text-slate-900'>{selectedTicketForResolve.ticketNumber || selectedTicketForResolve.id}</div>
                                <div className='text-slate-800 font-semibold'>{selectedTicketForResolve.ticketTitle || selectedTicketForResolve.title}</div>
                            </div>

                            <div>
                                <label className='font-semibold text-slate-700 mb-1 block'>Work Completed Remarks</label>
                                <textarea
                                    rows={3}
                                    value={resolveFormData.resolutionRemarks}
                                    onChange={(e) => setResolveFormData({ ...resolveFormData, resolutionRemarks: e.target.value })}
                                    className='w-full rounded-xl border border-slate-200 p-2'
                                    required
                                />
                            </div>

                            <div className='flex justify-end gap-2 pt-2 border-t border-slate-100'>
                                <button
                                    type='button'
                                    onClick={() => setIsResolveModalOpen(false)}
                                    className='rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600 hover:bg-slate-50'
                                >
                                    Cancel
                                </button>
                                <button
                                    type='submit'
                                    className='rounded-xl bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700'
                                >
                                    Submit Resolution
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* ========================================================================= */}
            {/* MODAL: FEEDBACK & CLOSURE CONFIRMATION                                    */}
            {/* ========================================================================= */}
            {isFeedbackModalOpen && selectedTicketForFeedback && (
                <div role='dialog' aria-modal='true' className='fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs overflow-y-auto'>
                    <div className='w-full max-w-md rounded-2xl bg-white p-6 shadow-xl space-y-4'>
                        <div className='flex items-center justify-between border-b border-slate-100 pb-3'>
                            <h3 className='text-base font-bold text-slate-900'>Requester Closure Sign-off</h3>
                            <button onClick={() => setIsFeedbackModalOpen(false)} className='text-slate-500 hover:text-slate-600'>
                                <X size={18} />
                            </button>
                        </div>

                        <form onSubmit={handleFeedbackSubmit} className='space-y-4 text-xs'>
                            <div className='p-3 rounded-xl bg-slate-50 border border-slate-100'>
                                <div className='font-mono font-bold text-slate-900'>{selectedTicketForFeedback.ticketNumber || selectedTicketForFeedback.id}</div>
                                <div className='text-slate-800 font-semibold'>{selectedTicketForFeedback.ticketTitle || selectedTicketForFeedback.title}</div>
                                <div className='text-emerald-700 mt-1 font-medium'>
                                    <b>Resolved As:</b> {selectedTicketForFeedback.resolutionSummary || selectedTicketForFeedback.resolutionRemarks || 'Service complete'}
                                </div>
                            </div>

                            <div>
                                <label className='font-semibold text-slate-700 mb-1 block'>Rate Resolution Quality</label>
                                <div className='flex items-center gap-2'>
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type='button'
                                            aria-label={`Rate ${star} out of 5`}
                                            onClick={() => setFeedbackFormData({ ...feedbackFormData, rating: star })}
                                            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-bold transition-colors ${
                                                star <= feedbackFormData.rating
                                                    ? 'border-amber-400 bg-amber-50 text-amber-800'
                                                    : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
                                            }`}
                                        >
                                            {star}
                                        </button>
                                    ))}
                                    <span className='font-bold text-slate-800 ml-2'>{feedbackFormData.rating} / 5 Stars</span>
                                </div>
                            </div>

                            <div>
                                <label className='font-semibold text-slate-700 mb-1 block'>Feedback / Comments</label>
                                <textarea
                                    rows={2}
                                    value={feedbackFormData.feedback}
                                    onChange={(e) => setFeedbackFormData({ ...feedbackFormData, feedback: e.target.value })}
                                    className='w-full rounded-xl border border-slate-200 p-2'
                                />
                            </div>

                            <div className='flex justify-end gap-2 pt-2 border-t border-slate-100'>
                                <button
                                    type='button'
                                    onClick={() => setIsFeedbackModalOpen(false)}
                                    className='rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600 hover:bg-slate-50'
                                >
                                    Cancel
                                </button>
                                <button
                                    type='submit'
                                    className='rounded-xl bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700'
                                >
                                    Confirm Closure & Save Rating
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* ========================================================================= */}
            {/* MODAL: TICKET DETAILS & TIMELINE                                          */}
            {/* ========================================================================= */}
            {isDetailsModalOpen && selectedTicketForDetails && (
                <div role='dialog' aria-modal='true' className='fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs overflow-y-auto'>
                    <div className='w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl space-y-4 max-h-[90vh] overflow-y-auto'>
                        <div className='flex items-center justify-between border-b border-slate-100 pb-3'>
                            <div className='flex items-center gap-3'>
                                <span className='font-mono text-sm font-bold text-[var(--erp-indigo)] bg-[#EEF2FF] px-2.5 py-1 rounded-lg border border-[#C7D2FE]'>
                                    {selectedTicketForDetails.ticketNumber || selectedTicketForDetails.id}
                                </span>
                                <h3 className='text-base font-bold text-slate-900'>Ticket Overview & Timeline</h3>
                            </div>
                            <button
                                onClick={() => {
                                    setIsDetailsModalOpen(false)
                                    setSelectedTicketForDetails(null)
                                }}
                                className='text-slate-500 hover:text-slate-600'
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Title and Status Badges */}
                        <div className='space-y-1.5'>
                            <div className='flex items-center gap-2 flex-wrap'>
                                <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-bold ${
                                    selectedTicketForDetails.priority === 'Critical'
                                        ? 'bg-rose-100 text-rose-800'
                                        : selectedTicketForDetails.priority === 'High'
                                        ? 'bg-amber-100 text-amber-800'
                                        : selectedTicketForDetails.priority === 'Medium'
                                        ? 'bg-[#EEF2FF] text-[var(--erp-indigo)]'
                                        : 'bg-slate-100 text-slate-700'
                                }`}>
                                    Priority: {selectedTicketForDetails.priority}
                                </span>
                                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${
                                    selectedTicketForDetails.status === 'Closed' || selectedTicketForDetails.status === 'Confirmed & Closed'
                                        ? 'bg-emerald-100 text-emerald-800'
                                        : selectedTicketForDetails.status === 'Resolved' || selectedTicketForDetails.status === 'Resolved (Awaiting Confirmation)'
                                        ? 'bg-[#EEF2FF] text-[var(--erp-indigo)]'
                                        : selectedTicketForDetails.status === 'In Progress' || selectedTicketForDetails.status === 'In-Progress'
                                        ? 'bg-amber-100 text-amber-800'
                                        : selectedTicketForDetails.status === 'Assigned'
                                        ? 'bg-[#EEF2FF] text-[var(--erp-indigo)]'
                                        : 'bg-[#EEF2FF] text-[var(--erp-indigo)]'
                                }`}>
                                    Status: {selectedTicketForDetails.status}
                                </span>
                                <span className='text-xs text-slate-500'>
                                    Target SLA: {selectedTicketForDetails.slaHours || 24}h ({selectedTicketForDetails.targetResolutionDateTime || 'Standard'})
                                </span>
                            </div>
                            <h4 className='text-base font-bold text-slate-900'>
                                {selectedTicketForDetails.ticketTitle || selectedTicketForDetails.title}
                            </h4>
                        </div>

                        {/* Metadata Details Grid */}
                        <div className='grid grid-cols-2 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs'>
                            <div>
                                <span className='text-xs uppercase font-semibold text-slate-500 block'>Requester</span>
                                <span className='font-semibold text-slate-900'>{selectedTicketForDetails.requestedByName || selectedTicketForDetails.raisedByName || 'Staff Member'}</span>
                            </div>
                            <div>
                                <span className='text-xs uppercase font-semibold text-slate-500 block'>Department</span>
                                <span className='text-slate-700'>{selectedTicketForDetails.requestingDepartment || selectedTicketForDetails.raisedByDepartment || 'Academics'}</span>
                            </div>
                            <div>
                                <span className='text-xs uppercase font-semibold text-slate-500 block'>Target Queue</span>
                                <span className='font-semibold text-[var(--erp-indigo)]'>{selectedTicketForDetails.targetDepartment}</span>
                            </div>
                            <div>
                                <span className='text-xs uppercase font-semibold text-slate-500 block'>Location / Room</span>
                                <span className='text-slate-700'>{selectedTicketForDetails.location}</span>
                            </div>
                            <div>
                                <span className='text-xs uppercase font-semibold text-slate-500 block'>Assigned Technician</span>
                                <span className='font-semibold text-slate-900'>{selectedTicketForDetails.assignedToName || selectedTicketForDetails.assignedStaffName || 'Unassigned'}</span>
                            </div>
                            <div>
                                <span className='text-xs uppercase font-semibold text-slate-500 block'>Created On</span>
                                <span className='text-slate-700'>{selectedTicketForDetails.createdDateTime || 'Recent'}</span>
                            </div>
                        </div>

                        {/* Issue Description */}
                        <div className='space-y-1 text-xs'>
                            <span className='font-semibold text-slate-700 block'>Issue Description & Remarks:</span>
                            <div className='p-3 rounded-xl bg-white border border-slate-200 text-slate-700 leading-relaxed whitespace-pre-wrap'>
                                {selectedTicketForDetails.description || 'No detailed description provided.'}
                            </div>
                        </div>

                        {/* Resolution Summary (if available) */}
                        {(selectedTicketForDetails.resolutionSummary || selectedTicketForDetails.resolutionRemarks) && (
                            <div className='space-y-1 text-xs'>
                                <span className='font-semibold text-emerald-800 block'>Work Resolution Summary:</span>
                                <div className='p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 leading-relaxed'>
                                    {selectedTicketForDetails.resolutionSummary || selectedTicketForDetails.resolutionRemarks}
                                    {selectedTicketForDetails.actualResolutionDateTime && (
                                        <div className='text-xs text-emerald-700 mt-1 font-medium'>
                                            Resolved on: {selectedTicketForDetails.actualResolutionDateTime}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Requester Feedback (if rated) */}
                        {(selectedTicketForDetails.requesterRating > 0 || selectedTicketForDetails.requesterFeedback?.rating > 0) && (
                            <div className='p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1'>
                                <div className='flex items-center gap-1 font-bold'>
                                    <span>Requester Verification & Sign-off:</span>
                                    <span className='text-amber-600'>
                                        {`${selectedTicketForDetails.requesterRating || selectedTicketForDetails.requesterFeedback?.rating || 5}/5`}
                                    </span>
                                </div>
                                <div className='italic text-slate-700'>
                                    "{typeof selectedTicketForDetails.requesterFeedback === 'string' ? selectedTicketForDetails.requesterFeedback : selectedTicketForDetails.requesterFeedback?.comments || selectedTicketForDetails.requesterFeedback?.feedback || 'Satisfactorily resolved.'}"
                                </div>
                            </div>
                        )}

                        {/* Audit Trail Timeline */}
                        <div className='space-y-2 pt-2 border-t border-slate-100'>
                            <h5 className='text-xs font-bold uppercase tracking-wider text-slate-500'>
                                Chronological Activity & Dispatch History
                            </h5>
                            <div className='space-y-2.5 max-h-56 overflow-y-auto pr-1'>
                                {(selectedTicketForDetails.timeline && selectedTicketForDetails.timeline.length > 0) ? (
                                    selectedTicketForDetails.timeline.map((item, idx) => (
                                        <div key={idx} className='flex items-start gap-2.5 text-xs'>
                                            <div className='mt-1 w-2 h-2 rounded-full bg-blue-500 shrink-0' />
                                            <div className='flex-1 p-2.5 rounded-xl bg-slate-50 border border-slate-100'>
                                                <div className='flex items-center justify-between font-medium text-slate-800 text-xs'>
                                                    <span className='font-bold text-slate-900'>{item.actorName || 'System'}</span>
                                                    <span className='text-slate-500 font-mono'>{item.timestamp}</span>
                                                </div>
                                                <div className='text-slate-600 mt-0.5 text-xs'>{item.notes}</div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className='p-3 rounded-xl bg-slate-50 text-slate-500 text-center text-xs'>
                                        Initial ticket submission recorded.
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Modal Footer with Actions */}
                        <div className='flex items-center justify-between pt-3 border-t border-slate-100'>
                            <button
                                type='button'
                                onClick={() => {
                                    setIsDetailsModalOpen(false)
                                    setSelectedTicketForDetails(null)
                                }}
                                className='rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50'
                            >
                                Close View
                            </button>

                            <div className='flex items-center gap-2'>
                                {(selectedTicketForDetails.status === 'Open' || selectedTicketForDetails.status === 'Submitted' || (!selectedTicketForDetails.assignedToName && !selectedTicketForDetails.assignedStaffName) || selectedTicketForDetails.assignedToName === 'Unassigned') && (
                                    <button
                                        onClick={() => {
                                            setIsDetailsModalOpen(false)
                                            setSelectedTicketForAssign(selectedTicketForDetails)
                                            setIsAssignModalOpen(true)
                                        }}
                                        className='rounded-xl bg-[var(--erp-indigo)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--erp-indigo-strong)]'
                                    >
                                        Assign Staff
                                    </button>
                                )}
                                {selectedTicketForDetails.status === 'Assigned' && (
                                    <button
                                        onClick={() => {
                                            handleStartWork(selectedTicketForDetails)
                                            setIsDetailsModalOpen(false)
                                        }}
                                        className='rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-semibold text-white hover:bg-amber-600'
                                    >
                                        Start Work
                                    </button>
                                )}
                                {(selectedTicketForDetails.status === 'In Progress' || selectedTicketForDetails.status === 'In-Progress' || selectedTicketForDetails.status === 'Assigned') && (
                                    <button
                                        onClick={() => {
                                            setIsDetailsModalOpen(false)
                                            setSelectedTicketForResolve(selectedTicketForDetails)
                                            setIsResolveModalOpen(true)
                                        }}
                                        className='rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700'
                                    >
                                        Resolve Ticket
                                    </button>
                                )}
                                {(selectedTicketForDetails.status === 'Resolved' || selectedTicketForDetails.status === 'Resolved (Awaiting Confirmation)') && (
                                    <button
                                        onClick={() => {
                                            setIsDetailsModalOpen(false)
                                            setSelectedTicketForFeedback(selectedTicketForDetails)
                                            setIsFeedbackModalOpen(true)
                                        }}
                                        className='rounded-xl bg-[var(--erp-indigo)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--erp-indigo-strong)]'
                                    >
                                        Sign-off & Close
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

