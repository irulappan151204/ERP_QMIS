import React from 'react'
import ExportModal from '../../../Common/CommonComponents/ExportModal'
import { Dialog, StatusBadge } from '../../../Common/ui'
import { downloadCsv, printHtml } from './hrUiState'

export const Badge = ({ value }) => (
    <StatusBadge status={value || '—'} />
)

export const Field = ({ label, children }) => (
    <label className='flex flex-col gap-y-2 text-sm font-medium text-slate-600'>
        {label}
        {children}
    </label>
)

export const inputClass = 'text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'

export const Modal = ({ title, onClose, children, wide = false }) => (
    <Dialog open onClose={onClose} title={title} size={wide ? 'xl' : 'lg'}>
        {children}
    </Dialog>
)

export const PrimaryButton = ({ children, onClick, type = 'button' }) => (
    <button type={type} onClick={onClick} className='bg-[var(--erp-indigo)] text-white text-sm px-4 py-2 rounded-xl hover:bg-[var(--erp-indigo-strong)] cursor-pointer'>{children}</button>
)

export const GhostButton = ({ children, onClick, type = 'button' }) => (
    <button type={type} onClick={onClick} className='bg-white text-[var(--erp-indigo)] text-sm px-4 py-2 rounded-xl border border-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white cursor-pointer'>{children}</button>
)

export const HrExport = ({ open, setOpen, rows, filename }) => (
    <ExportModal
        exportModal={open}
        setExportModal={setOpen}
        exportDescription={`You are exporting ${rows.length} record(s).`}
        onExport={(format) => {
            if (format === 'pdf') printHtml(filename, `<h1>${filename}</h1><pre>${JSON.stringify(rows, null, 2)}</pre>`)
            else downloadCsv(format === 'excel' ? filename.replace(/\.csv$/, '') : filename, rows)
            setOpen(false)
        }}
    />
)

export const Select = ({ label, value, onChange, options, allLabel = 'All' }) => (
    <Field label={label}>
        <select className={inputClass} value={value} onChange={onChange}>
            <option value=''>{allLabel}</option>
            {options.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
    </Field>
)

export const SearchBox = ({ value, onChange, placeholder }) => (
    <Field label='Search'>
        <input className={inputClass} value={value} onChange={onChange} placeholder={placeholder} />
    </Field>
)

export const TableWrap = ({ title, action, children }) => (
    <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 mt-6'>
        <div className='flex justify-between items-center sm:flex-row flex-col gap-y-2 mb-4'>
            <h2 className='text-xl font-medium text-[var(--erp-ink)]'>{title}</h2>
            <div className='flex flex-wrap gap-2'>{action}</div>
        </div>
        <div className='relative overflow-x-auto'>{children}</div>
    </div>
)

export const th = 'px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase text-xs whitespace-nowrap'
export const td = 'px-2 py-4 text-[var(--erp-slate)] text-sm'

export function PageIntro({ text, children }) {
    if (!children) return null
    return (
        <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
            {children}
        </div>
    )
}

