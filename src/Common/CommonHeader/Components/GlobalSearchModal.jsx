import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Search } from 'lucide-react'
import Dialog from '../../ui/Dialog'
import { getNavigationForPath } from '../../navigation/navigationRegistry'
import { useAuth } from '../../../context/AuthContext'

const GlobalSearchModal = ({ open, onClose }) => {
    const navigate = useNavigate()
    const location = useLocation()
    const { role } = useAuth()
    const [query, setQuery] = useState('')
    const [selectedIndex, setSelectedIndex] = useState(0)
    const inputRef = useRef(null)

    const destinations = useMemo(() => {
        const items = getNavigationForPath(location.pathname, role)
        const list = []
        items.forEach((item) => {
            if (item.to && item.to !== '#0' && item.to !== '#') {
                list.push({
                    title: item.title,
                    parentTitle: '',
                    to: item.to,
                })
            }
            if (Array.isArray(item.subLinks)) {
                item.subLinks.forEach((sub) => {
                    if (sub.to && sub.to !== '#0' && sub.to !== '#') {
                        list.push({
                            title: sub.title,
                            parentTitle: item.title,
                            to: sub.to,
                        })
                    }
                })
            }
        })
        return list
    }, [location.pathname, role])

    const matches = useMemo(() => {
        const q = query.trim().toLowerCase()
        if (!q) return destinations.slice(0, 12)
        return destinations
            .filter(
                (entry) =>
                    entry.title.toLowerCase().includes(q) ||
                    entry.parentTitle.toLowerCase().includes(q) ||
                    entry.to.toLowerCase().includes(q)
            )
            .slice(0, 15)
    }, [destinations, query])

    useEffect(() => {
        if (!open) {
            setQuery('')
            setSelectedIndex(0)
        }
    }, [open])

    const handleSelect = (target) => {
        if (!target) return
        navigate(target.to)
        onClose?.()
    }

    const handleKeyDown = (event) => {
        if (event.key === 'ArrowDown') {
            event.preventDefault()
            setSelectedIndex((prev) => (matches.length ? (prev + 1) % matches.length : 0))
        } else if (event.key === 'ArrowUp') {
            event.preventDefault()
            setSelectedIndex((prev) => (matches.length ? (prev - 1 + matches.length) % matches.length : 0))
        } else if (event.key === 'Enter' && matches[selectedIndex]) {
            event.preventDefault()
            handleSelect(matches[selectedIndex])
        }
    }

    return (
        <Dialog
            open={open}
            onClose={onClose}
            title='Quick navigation'
            description='Jump directly to any page permitted for your role.'
            size='md'
            initialFocusRef={inputRef}
        >
            <div className='space-y-3' onKeyDown={handleKeyDown}>
                <label className='relative block'>
                    <span className='sr-only'>Search pages and modules</span>
                    <Search
                        aria-hidden='true'
                        size={16}
                        className='pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--erp-muted)]'
                    />
                    <input
                        ref={inputRef}
                        type='search'
                        value={query}
                        onChange={(e) => {
                            setQuery(e.target.value)
                            setSelectedIndex(0)
                        }}
                        placeholder='Search modules, approvals, attendance, fees...'
                        className='min-h-11 w-full rounded-xl border border-[var(--erp-line-strong)] bg-white py-2 pl-9 pr-3 text-sm text-[var(--erp-ink)]'
                    />
                </label>

                <ul className='max-h-80 space-y-1 overflow-y-auto' role='listbox' aria-label='Matching pages'>
                    {matches.length === 0 ? (
                        <li className='rounded-xl border border-[var(--erp-line)] bg-[var(--erp-canvas)] px-4 py-6 text-center text-sm text-[var(--erp-slate)]'>
                            No matching pages found for this role.
                        </li>
                    ) : (
                        matches.map((entry, idx) => {
                            const active = idx === selectedIndex
                            return (
                                <li key={`${entry.to}-${entry.title}`}>
                                    <button
                                        type='button'
                                        onClick={() => handleSelect(entry)}
                                        className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                                            active
                                                ? 'bg-[#EEF2FF] text-[var(--erp-indigo)]'
                                                : 'text-[var(--erp-ink)] hover:bg-[var(--erp-canvas)]'
                                        }`}
                                    >
                                        <div className='min-w-0'>
                                            <p className='truncate font-semibold'>{entry.title}</p>
                                            {entry.parentTitle && (
                                                <p className='truncate text-xs text-[var(--erp-muted)]'>
                                                    {entry.parentTitle}
                                                </p>
                                            )}
                                        </div>
                                        <ArrowRight size={14} className='shrink-0 text-[var(--erp-muted)]' />
                                    </button>
                                </li>
                            )
                        })
                    )}
                </ul>
            </div>
        </Dialog>
    )
}

export default GlobalSearchModal
