import { statusClass } from './statusClass'

export function StatusBadge({ status }) {
    if (!status) return <span className='text-[var(--erp-slate)]'>—</span>
    return (
        <span className={`px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${statusClass(status)}`}>
            {status}
        </span>
    )
}
