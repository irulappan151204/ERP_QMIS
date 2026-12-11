import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, ChevronDown, UsersRound } from 'lucide-react'
import { useParentChild } from '../../../context/ParentChildContext'
import { formatGradeSection } from '../../Student/studentPortalConfig'
import { PARENT_SELECT_CHILD_ROUTE } from '../parentPortalConfig'

const SwitchChild = () => {
    const navigate = useNavigate()
    const { mappedChildren, activeStudent, activeStudentId, selectChild, hasMultipleChildren } = useParentChild()
    const [open, setOpen] = useState(false)
    const dropdownRef = useRef(null)

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    if (!activeStudent) return null

    const handleSelect = (studentId) => {
        selectChild(studentId)
        setOpen(false)
    }

    return (
        <div className='relative' ref={dropdownRef}>
            <button
                type='button'
                onClick={() => setOpen((prev) => !prev)}
                className='flex items-center gap-2 px-3 py-2 rounded-lg border border-[var(--erp-line)] bg-[var(--erp-canvas)] hover:border-[#515DEF33] transition-colors cursor-pointer max-w-[240px]'
            >
                <div className='w-8 h-8 rounded-full bg-[#EEF2FF] flex items-center justify-center shrink-0'>
                    <UsersRound size={16} className='text-[var(--erp-indigo)]' />
                </div>
                <div className='text-left min-w-0 hidden sm:block'>
                    <p className='text-xs text-slate-600 leading-none'>Current Child</p>
                    <p className='text-sm font-semibold text-[var(--erp-ink)] truncate'>{activeStudent.name}</p>
                </div>
                <ChevronDown size={16} className='text-[var(--erp-slate)] shrink-0' />
            </button>

            {open && (
                <div className='absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-lg border border-[var(--erp-line)] z-50 overflow-hidden'>
                    <div className='px-4 py-3 border-b border-[var(--erp-line)] bg-[var(--erp-canvas)]'>
                        <p className='text-sm font-semibold text-[var(--erp-ink)]'>Switch Child</p>
                        <p className='text-xs text-[var(--erp-slate)] mt-0.5'>{formatGradeSection(activeStudent)}</p>
                    </div>
                    <ul className='py-2 max-h-64 overflow-y-auto'>
                        {mappedChildren.map((child) => {
                            const isActive = child.id === activeStudentId
                            return (
                                <li key={child.id}>
                                    <button
                                        type='button'
                                        onClick={() => handleSelect(child.id)}
                                        className={`w-full text-left px-4 py-3 hover:bg-[#EEF2FF] transition-colors cursor-pointer flex items-start gap-3 ${isActive ? 'bg-[#EEF2FF]' : ''}`}
                                    >
                                        <span className='mt-0.5 shrink-0'>
                                            {isActive ? (
                                                <Check size={16} className='text-[var(--erp-indigo)]' />
                                            ) : (
                                                <span className='inline-block w-4' />
                                            )}
                                        </span>
                                        <span>
                                            <span className='block text-sm font-medium text-[var(--erp-ink)]'>{child.name}</span>
                                            <span className='block text-xs text-[var(--erp-slate)] mt-0.5'>{formatGradeSection(child)}</span>
                                        </span>
                                    </button>
                                </li>
                            )
                        })}
                    </ul>
                    {hasMultipleChildren && (
                        <div className='px-4 py-3 border-t border-[var(--erp-line)]'>
                            <button
                                type='button'
                                onClick={() => {
                                    setOpen(false)
                                    navigate(PARENT_SELECT_CHILD_ROUTE)
                                }}
                                className='text-sm text-[var(--erp-indigo)] hover:underline cursor-pointer'
                            >
                                View all children
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

export default SwitchChild
