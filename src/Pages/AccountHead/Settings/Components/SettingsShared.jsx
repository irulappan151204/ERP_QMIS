import React from 'react'

export const SettingsPanel = ({ title, sub, action, children }) => (
    <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
        {(title || action) && (
            <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4'>
                <div>
                    {title && <h3 className='text-base font-semibold text-[var(--erp-ink)]'>{title}</h3>}
                    {sub && <p className='text-sm text-[var(--erp-slate)] mt-1'>{sub}</p>}
                </div>
                {action}
            </div>
        )}
        {children}
    </div>
)

export const FormField = ({ label, children }) => (
    <div>
        <label className='block text-xs text-[var(--erp-slate)] mb-1.5'>{label}</label>
        {children}
    </div>
)

export const fieldClass =
    'w-full text-sm border border-[var(--erp-line-strong)] rounded-xl px-3 py-2 text-[var(--erp-ink)] bg-white focus:outline-none focus:border-[var(--erp-indigo)]'

export const FormGrid = ({ children }) => (
    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>{children}</div>
)

export const Toggle = ({ enabled, onChange, ariaLabel }) => (
    <button
        type='button'
        role='switch'
        aria-checked={enabled}
        aria-label={ariaLabel}
        onClick={() => onChange(!enabled)}
        className={`relative w-[34px] h-[19px] rounded-full shrink-0 cursor-pointer transition-colors border ${
            enabled
                ? 'bg-[var(--erp-indigo)] border-[var(--erp-indigo)]'
                : 'bg-[var(--erp-canvas)] border-[var(--erp-line-strong)]'
        }`}
    >
        <span
            className={`absolute top-[2px] size-3.5 rounded-full bg-white transition-colors ${
                enabled ? 'left-[17px]' : 'left-[2px]'
            }`}
        />
    </button>
)

export const SettingRow = ({ label, sub, enabled, onChange }) => (
    <div className='flex items-center justify-between gap-4 py-3 border-b border-[var(--erp-line)] last:border-b-0'>
        <div>
            <p className='text-sm font-medium text-[var(--erp-ink)]'>{label}</p>
            {sub && <p className='text-xs text-[var(--erp-slate)] mt-0.5'>{sub}</p>}
        </div>
        <Toggle enabled={enabled} onChange={onChange} ariaLabel={label} />
    </div>
)
