import React from 'react'
import { FileText, Lock } from 'lucide-react'

const inputClass =
    'text-sm text-[var(--erp-ink)] border border-[#E0E0E0] rounded-lg px-3 py-3 w-full min-h-[120px] resize-y focus:border-[var(--erp-indigo)] outline-none transition-colors'

const StructuredRecommendations = ({ generalRemarks, onRemarksChange }) => (
    <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-5'>
        <div className='mb-4'>
            <h3 className='text-lg font-semibold text-[var(--erp-ink)]'>Audit Report</h3>
            <p className='text-sm text-[var(--erp-slate)] mt-1'>Add final remarks and observations for this audit.</p>
        </div>
        <div className='flex flex-col gap-y-2'>
            <label className='text-sm font-semibold text-[var(--erp-ink)]'>General Remarks</label>
            <textarea
                value={generalRemarks}
                onChange={(e) => onRemarksChange(e.target.value)}
                placeholder='Enter general remarks, recommendations, and conclusions for this audit...'
                className={inputClass}
            />
        </div>
    </div>
)

export const TemplateBadge = ({ templateName, version }) => (
    <div className='inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--erp-indigo)]/10 border border-[var(--erp-indigo)]/20'>
        <FileText size={14} className='text-[var(--erp-indigo)]' />
        <span className='text-xs font-medium text-[var(--erp-indigo)]'>
            Generated from Template · {templateName} · v{version}
        </span>
        <span className='inline-flex items-center gap-1 text-xs text-[var(--erp-slate)] bg-white px-2 py-0.5 rounded-full'>
            <Lock size={10} />
            Read Only Structure
        </span>
    </div>
)

export default StructuredRecommendations
