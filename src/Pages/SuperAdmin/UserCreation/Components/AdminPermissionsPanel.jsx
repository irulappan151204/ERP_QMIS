import React from 'react'
import { ADMIN_PERMISSION_MODULES } from '../adminUsersData'

const selectableModules = ADMIN_PERMISSION_MODULES.filter((module) => !module.alwaysOn)

const AdminPermissionsPanel = ({
    permissions,
    onToggle,
    onToggleAll,
    disabled = false,
}) => {
    const selectedCount = selectableModules.filter((module) => permissions[module.key]).length
    const totalCount = selectableModules.length
    const allSelected = selectedCount === totalCount

    return (
        <div>
            <div className='flex flex-wrap items-center justify-between gap-3 mb-3'>
                <label className='text-sm font-medium text-slate-600'>Module Permissions</label>
                {!disabled && (
                    <button
                        type='button'
                        onClick={() => onToggleAll(!allSelected)}
                        className='text-xs font-semibold text-[var(--erp-indigo)] hover:underline cursor-pointer'
                    >
                        {allSelected ? 'Clear All' : 'Select All'}
                    </button>
                )}
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 rounded-xl border border-[var(--erp-canvas)] p-3 bg-[var(--erp-canvas)]'>
                {selectableModules.map((module) => (
                    <label
                        key={module.key}
                        className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors ${
                            permissions[module.key]
                                ? 'bg-[#EEF2FF] text-[var(--erp-indigo)] border border-[#515DEF33]'
                                : 'bg-white text-[var(--erp-slate)] border border-[var(--erp-canvas)]'
                        } ${disabled ? 'cursor-default' : 'cursor-pointer'}`}
                    >
                        <input
                            type='checkbox'
                            checked={Boolean(permissions[module.key])}
                            onChange={() => onToggle(module.key)}
                            disabled={disabled}
                            className='accent-[var(--erp-indigo)]'
                        />
                        {module.label}
                    </label>
                ))}
            </div>
            <p className='text-xs text-[var(--erp-slate)] mt-2'>
                {selectedCount} of {totalCount} modules selected. Dashboard access is always enabled for administrators.
            </p>
        </div>
    )
}

export default AdminPermissionsPanel
