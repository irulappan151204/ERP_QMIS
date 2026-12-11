import React, { useEffect, useMemo } from 'react'
import { getUsersByRole } from '../taskData'

const UserMultiSelect = ({ roleKey, selectedUserIds, onChange, disabled = false }) => {
    const users = useMemo(() => getUsersByRole(roleKey), [roleKey])
    const allSelected = users.length > 0 && users.every((user) => selectedUserIds.includes(user.id))

    useEffect(() => {
        if (!roleKey && selectedUserIds.length) {
            onChange([])
        }
    }, [roleKey, selectedUserIds.length, onChange])

    const toggleUser = (userId) => {
        if (disabled) return
        if (selectedUserIds.includes(userId)) {
            onChange(selectedUserIds.filter((id) => id !== userId))
            return
        }
        onChange([...selectedUserIds, userId])
    }

    const toggleAll = () => {
        if (disabled || !users.length) return
        onChange(allSelected ? [] : users.map((user) => user.id))
    }

    if (!roleKey) {
        return (
            <div className='text-sm text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-3 py-3 bg-[var(--erp-canvas)]'>
                Select a role to choose users
            </div>
        )
    }

    if (!users.length) {
        return (
            <div className='text-sm text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-3 py-3 bg-[var(--erp-canvas)]'>
                No users available for this role
            </div>
        )
    }

    return (
        <div className={`border border-[var(--erp-line-strong)] rounded-md ${disabled ? 'opacity-60 pointer-events-none' : ''}`}>
            <label className='flex items-center gap-3 px-3 py-2.5 border-b border-[var(--erp-canvas)] bg-[#EEF2FF] cursor-pointer hover:bg-[var(--erp-canvas)]'>
                <input
                    type='checkbox'
                    checked={allSelected}
                    onChange={toggleAll}
                    className='size-4 accent-[var(--erp-indigo)] cursor-pointer'
                />
                <span className='text-sm font-medium text-[var(--erp-indigo)]'>All</span>
                <span className='text-xs text-slate-600'>({users.length} users)</span>
            </label>
            <div className='max-h-44 overflow-y-auto p-2 space-y-1'>
                {users.map((user) => (
                    <label
                        key={user.id}
                        className='flex items-center gap-3 px-2 py-2 rounded-md hover:bg-slate-50 cursor-pointer'
                    >
                        <input
                            type='checkbox'
                            checked={selectedUserIds.includes(user.id)}
                            onChange={() => toggleUser(user.id)}
                            className='size-4 accent-[var(--erp-indigo)] cursor-pointer'
                        />
                        <span className='text-sm text-[var(--erp-ink)]'>{user.name}</span>
                        <span className='text-xs text-slate-600'>({user.id})</span>
                    </label>
                ))}
            </div>
            {selectedUserIds.length > 0 && (
                <p className='text-xs text-[var(--erp-indigo)] px-3 py-2 border-t border-[var(--erp-canvas)]'>
                    {allSelected ? 'All users selected' : `${selectedUserIds.length} user(s) selected`}
                </p>
            )}
        </div>
    )
}

export default UserMultiSelect
