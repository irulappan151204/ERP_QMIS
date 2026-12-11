import React, { useMemo, useState } from 'react'
import { Check, MessageSquare, Search, X } from 'lucide-react'
import { DIRECTORY_CONTACTS } from '../communicationData'
import UserAvatar from './UserAvatar'
import Dialog from '../../ui/Dialog'

const NewMessageModal = ({ open, onClose, currentUserId, existingParticipantIds = [], onSelect }) => {
    const [query, setQuery] = useState('')
    const [selectedDept, setSelectedDept] = useState('All')

    const departments = useMemo(() => {
        const depts = Array.from(new Set(DIRECTORY_CONTACTS.map((c) => c.department).filter(Boolean))).sort()
        return ['All', ...depts]
    }, [])

    const contacts = useMemo(() => {
        const q = query.trim().toLowerCase()
        return DIRECTORY_CONTACTS.filter((contact) => {
            if (contact.id === currentUserId) return false
            if (selectedDept !== 'All' && contact.department !== selectedDept) return false
            if (!q) return true
            return (
                contact.name.toLowerCase().includes(q) ||
                contact.employeeId.toLowerCase().includes(q) ||
                contact.role.toLowerCase().includes(q) ||
                contact.department.toLowerCase().includes(q)
            )
        })
    }, [currentUserId, query, selectedDept])

    return (
        <Dialog open={open} onClose={onClose} title='New conversation' description='Connect with staff, leadership, or student representatives.' size='md' contentClassName='!px-0 !pb-2 !pt-3'>
            <div className="space-y-3 border-b border-[var(--erp-line)] px-4 pb-3">
                <div className="relative">
                    <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--erp-slate)]" />
                    <input
                        data-autofocus
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search by name, employee ID, role, or department..."
                        className="w-full rounded-xl border border-[var(--erp-line)] bg-[var(--erp-canvas)]/70 py-2 pl-9 pr-9 text-sm text-[var(--erp-ink)] outline-none transition-colors focus:border-[var(--erp-indigo)] focus:bg-white focus:ring-2 focus:ring-[var(--erp-indigo)]/15"
                    />
                    {query && (
                        <button
                            type="button"
                            onClick={() => setQuery('')}
                            aria-label="Clear directory search"
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[var(--erp-slate)] hover:text-[var(--erp-ink)] cursor-pointer"
                        >
                            <X size={14} />
                        </button>
                    )}
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
                    {departments.map((dept) => (
                        <button
                            key={dept}
                            type="button"
                            onClick={() => setSelectedDept(dept)}
                            className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                                selectedDept === dept
                                    ? 'bg-[var(--erp-indigo)] text-white'
                                    : 'border border-[var(--erp-line)] bg-white text-[var(--erp-slate)] hover:bg-[var(--erp-canvas)]'
                            }`}
                        >
                            {dept}
                        </button>
                    ))}
                </div>
            </div>

            <div className="max-h-80 overflow-y-auto px-3 py-2 space-y-1">
                {contacts.length === 0 ? (
                    <div className="px-3 py-10 text-center">
                        <MessageSquare size={22} className="mx-auto text-slate-300 mb-2" />
                        <p className="text-sm font-medium text-[var(--erp-ink)]">No matching contacts</p>
                        <p className="text-xs text-[var(--erp-slate)] mt-0.5">Try clearing filters or searching another role.</p>
                    </div>
                ) : (
                    contacts.map((contact) => {
                        const alreadyExists = existingParticipantIds.includes(contact.id)
                        return (
                            <button
                                key={contact.id}
                                type="button"
                                onClick={() => onSelect(contact)}
                                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[var(--erp-canvas)] cursor-pointer group"
                            >
                                <UserAvatar name={contact.name} color={contact.avatarColor} />
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-2">
                                        <p className="truncate text-sm font-semibold text-[var(--erp-ink)] group-hover:text-[var(--erp-indigo)]">
                                            {contact.name}
                                        </p>
                                        {alreadyExists && (
                                            <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF2FF] border border-[#C7D2FE] px-2 py-0.5 text-[11px] font-semibold text-[var(--erp-indigo)] shrink-0">
                                                <Check size={10} /> Active
                                            </span>
                                        )}
                                    </div>
                                    <p className="truncate text-xs text-[var(--erp-slate)] mt-0.5">
                                        {contact.role} · {contact.department} · <span className="font-mono">{contact.employeeId}</span>
                                    </p>
                                </div>
                            </button>
                        )
                    })
                )}
            </div>
        </Dialog>
    )
}

export default NewMessageModal
