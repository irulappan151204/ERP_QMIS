import React from 'react'
import { FileText } from 'lucide-react'

const AttachmentChip = ({ filename }) => {
    if (!filename) {
        return <span className='text-[var(--erp-slate)]'>—</span>
    }

    return (
        <span
            className='inline-flex items-center gap-1.5 max-w-full rounded-md border border-[var(--erp-line)] bg-[var(--erp-canvas)] px-2.5 py-1 text-xs text-[var(--erp-slate)] cursor-default'
            title={filename}
        >
            <FileText size={14} className='shrink-0 text-slate-600' />
            <span className='truncate'>{filename}</span>
        </span>
    )
}

export default AttachmentChip
