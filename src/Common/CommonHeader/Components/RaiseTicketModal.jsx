import React, { useState, useMemo } from 'react'
import { LifeBuoy, X, Users, Check, Building2, AlertCircle } from 'lucide-react'
import { toast } from 'react-toastify'
import { useAuth } from '../../../context/AuthContext'
import { createTicket } from '../../demoDomain/itTickets'
import {
    DEPARTMENT_CONFIGS,
    raiseDepartmentTicket,
} from '../../DepartmentTicketing/departmentTicketingData'
import { ENTERPRISE_EMPLOYEES } from '../../AttendanceAndLeave/attendanceLeaveData'
import { Button } from '../../ui'

const inputClass =
    'w-full rounded-lg border border-[var(--erp-line-strong)] bg-white px-3 py-2 text-xs text-[var(--erp-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--erp-indigo)]'

const RaiseTicketModal = () => {
    const { user, role } = useAuth()
    const [isOpen, setIsOpen] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)

    const [targetDepartment, setTargetDepartment] = useState(DEPARTMENT_CONFIGS[0].name)
    const [priority, setPriority] = useState('Medium')
    const [subject, setSubject] = useState('')
    const [location, setLocation] = useState('')
    const [description, setDescription] = useState('')
    const [selectedMemberIds, setSelectedMemberIds] = useState([])

    // Active department configuration
    const activeDeptConfig = useMemo(() => {
        return DEPARTMENT_CONFIGS.find((d) => d.name === targetDepartment) || DEPARTMENT_CONFIGS[0]
    }, [targetDepartment])

    const [issueCategory, setIssueCategory] = useState(DEPARTMENT_CONFIGS[0].categories[0] || 'General')

    // Handle department change
    const handleDepartmentChange = (deptName) => {
        setTargetDepartment(deptName)
        const cfg = DEPARTMENT_CONFIGS.find((d) => d.name === deptName)
        if (cfg && cfg.categories.length > 0) {
            setIssueCategory(cfg.categories[0])
        }
    }

    // Toggle multi-member selection
    const toggleMemberSelection = (empId) => {
        setSelectedMemberIds((prev) =>
            prev.includes(empId) ? prev.filter((id) => id !== empId) : [...prev, empId]
        )
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!subject.trim()) {
            toast.error('Please enter a ticket title / subject.')
            return
        }

        setIsSubmitting(true)
        try {
            const requesterName = user?.name || user?.email?.split('@')[0] || 'School Staff'
            const requesterId = user?.employeeId || user?.id || 'EMP-STF-001'
            const requesterRole = role || 'Staff'

            const selectedMemberObjects = ENTERPRISE_EMPLOYEES.filter((emp) =>
                selectedMemberIds.includes(emp.id)
            ).map((emp) => ({
                id: emp.id,
                name: emp.name,
                designation: emp.designation,
                department: emp.department,
            }))

            const newTicket = raiseDepartmentTicket({
                ticketTitle: subject.trim(),
                targetDepartment,
                issueCategory,
                priority,
                requestedById: requesterId,
                requestedByName: requesterName,
                requestingDepartment: requesterRole,
                location: location.trim() || 'Campus Main Block',
                description: description.trim(),
                attachments: [],
                teamMembers: selectedMemberObjects,
            })

            // Keep IT backward compatibility if target is IT
            if (targetDepartment.includes('IT')) {
                try {
                    createTicket({
                        requesterName,
                        requesterRole,
                        department: location || requesterRole,
                        issueType: 'Hardware',
                        priority,
                        subject: subject.trim(),
                        description: description.trim(),
                        location: location.trim(),
                    })
                } catch {
                    /* ignore */
                }
            }

            if (typeof window !== 'undefined') {
                window.dispatchEvent(new Event('schoolerp-tickets-sync'))
            }

            toast.success(`Support Ticket ${newTicket.id} routed to ${targetDepartment}!`)
            setIsOpen(false)
            setSubject('')
            setLocation('')
            setDescription('')
            setSelectedMemberIds([])
        } catch (err) {
            toast.error('Failed to raise ticket: ' + err.message)
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <>
            <Button
                variant='outline'
                size='sm'
                onClick={() => setIsOpen(true)}
                icon={<LifeBuoy size={16} />}
                title='Raise a Department Support Ticket'
            >
                <span className='hidden md:inline'>Raise Ticket</span>
            </Button>

            {isOpen && (
                <div
                    className='fixed inset-0 z-250 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs'
                    role='dialog'
                    aria-modal='true'
                >
                    <div className='w-full max-w-xl max-h-[90vh] flex flex-col rounded-2xl bg-white shadow-2xl overflow-hidden'>
                        <div className='flex items-center justify-between border-b border-slate-200 px-6 py-4 bg-slate-50'>
                            <div className='flex items-center gap-3'>
                                <span className='rounded-xl bg-[#EEF2FF] p-2 text-[var(--erp-indigo)]'>
                                    <LifeBuoy size={20} />
                                </span>
                                <div>
                                    <h2 className='text-base font-bold text-slate-900'>
                                        Raise Department Support Ticket
                                    </h2>
                                    <p className='text-xs text-slate-500'>
                                        Route service requests across IT, Facilities, Transport, Stores, HR &amp; Finance
                                    </p>
                                </div>
                            </div>
                            <button
                                type='button'
                                onClick={() => setIsOpen(false)}
                                className='rounded-lg p-1.5 text-slate-500 hover:text-slate-600 cursor-pointer'
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className='p-6 overflow-y-auto space-y-4 text-xs'>
                            {/* Target Department & Priority */}
                            <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                                <div>
                                    <label className='block font-semibold text-slate-700 mb-1'>
                                        Target Department *
                                    </label>
                                    <select
                                        value={targetDepartment}
                                        onChange={(e) => handleDepartmentChange(e.target.value)}
                                        className={inputClass}
                                    >
                                        {DEPARTMENT_CONFIGS.map((dept) => (
                                            <option key={dept.code} value={dept.name}>
                                                {dept.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className='block font-semibold text-slate-700 mb-1'>
                                        Priority Level *
                                    </label>
                                    <select
                                        value={priority}
                                        onChange={(e) => setPriority(e.target.value)}
                                        className={inputClass}
                                    >
                                        <option value='Low'>Low (Routine)</option>
                                        <option value='Medium'>Medium (Standard)</option>
                                        <option value='High'>High (Urgent)</option>
                                        <option value='Critical'>Critical (Emergency)</option>
                                    </select>
                                </div>
                            </div>

                            {/* Issue Category & Location */}
                            <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                                <div>
                                    <label className='block font-semibold text-slate-700 mb-1'>
                                        Category ({activeDeptConfig.code}) *
                                    </label>
                                    <select
                                        value={issueCategory}
                                        onChange={(e) => setIssueCategory(e.target.value)}
                                        className={inputClass}
                                    >
                                        {activeDeptConfig.categories.map((cat) => (
                                            <option key={cat} value={cat}>
                                                {cat}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className='block font-semibold text-slate-700 mb-1'>
                                        Location / Room / Area *
                                    </label>
                                    <input
                                        type='text'
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                        placeholder='e.g., Room 204, Secondary Wing'
                                        required
                                        className={inputClass}
                                    />
                                </div>
                            </div>

                            {/* Ticket Subject */}
                            <div>
                                <label className='block font-semibold text-slate-700 mb-1'>
                                    Ticket Subject / Short Summary *
                                </label>
                                <input
                                    type='text'
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                    placeholder='e.g., Interactive Smartboard HDMI failure during Grade 10 Physics'
                                    required
                                    className={inputClass}
                                />
                            </div>

                            {/* Detailed Description */}
                            <div>
                                <label className='block font-semibold text-slate-700 mb-1'>
                                    Issue Description &amp; Details
                                </label>
                                <textarea
                                    rows={3}
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder='Describe symptoms, errors observed, or specific requirements...'
                                    className={inputClass}
                                />
                            </div>

                            {/* Multi-Member Selection (Requirement: Add option to select members, including multi-selecting multiple members) */}
                            <div>
                                <div className='flex items-center justify-between mb-1.5'>
                                    <label className='font-semibold text-slate-700 flex items-center gap-1.5'>
                                        <Users size={14} className='text-[var(--erp-indigo)]' />
                                        Include Concerned Staff / Collaborators (Multi-Select)
                                    </label>
                                    <span className='text-xs text-slate-500'>
                                        {selectedMemberIds.length} member{selectedMemberIds.length === 1 ? '' : 's'} selected
                                    </span>
                                </div>
                                <div className='max-h-36 overflow-y-auto rounded-xl border border-slate-200 p-2 bg-slate-50 space-y-1'>
                                    {ENTERPRISE_EMPLOYEES.slice(0, 15).map((emp) => {
                                        const isSelected = selectedMemberIds.includes(emp.id)
                                        return (
                                            <div
                                                key={emp.id}
                                                onClick={() => toggleMemberSelection(emp.id)}
                                                className={`flex items-center justify-between p-2 rounded-lg cursor-pointer text-xs transition-colors ${
                                                    isSelected
                                                        ? 'bg-[#EEF2FF] text-[var(--erp-indigo)] border border-[#C7D2FE]'
                                                        : 'bg-white hover:bg-slate-100 border border-slate-200 text-slate-700'
                                                }`}
                                            >
                                                <div>
                                                    <span className='font-bold'>{emp.name}</span>
                                                    <span className='text-xs text-slate-500 ml-1.5 font-mono'>
                                                        ({emp.id}) • {emp.designation} [{emp.department}]
                                                    </span>
                                                </div>
                                                <div
                                                    className={`w-4 h-4 rounded flex items-center justify-center border ${
                                                        isSelected
                                                            ? 'bg-[var(--erp-indigo)] border-[var(--erp-indigo)] text-white'
                                                            : 'border-slate-300 bg-white'
                                                    }`}
                                                >
                                                    {isSelected && <Check size={12} />}
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>

                            <div className='flex items-center justify-end gap-2 border-t border-slate-200 pt-4'>
                                <Button
                                    variant='secondary'
                                    onClick={() => setIsOpen(false)}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type='submit'
                                    variant='primary'
                                    loading={isSubmitting}
                                    loadingText='Routing Ticket…'
                                >
                                    Submit & Route Ticket
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    )
}

export default RaiseTicketModal
