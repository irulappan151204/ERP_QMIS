import React from 'react'
import { AUDIT_STATUS_STAGES, getStatusProgressIndex } from '../executeAuditData'

const AuditStatusProgress = ({ status }) => {
    const activeIndex = getStatusProgressIndex(status)
    const progressPercent = (activeIndex / (AUDIT_STATUS_STAGES.length - 1)) * 100

    return (
        <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
            <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4'>
                <h3 className='text-base font-semibold text-[var(--erp-ink)]'>Audit Status</h3>
                <span className='text-sm font-semibold text-[var(--erp-indigo)] px-3 py-1 rounded-lg bg-[var(--erp-indigo)]/10'>
                    {status}
                </span>
            </div>

            <div className='relative h-2 bg-[var(--erp-canvas)] rounded-full mb-6'>
                <div
                    className='absolute left-0 top-0 h-full bg-[var(--erp-indigo)] rounded-full transition-[width] duration-500'
                    style={{ width: `${progressPercent}%` }}
                />
            </div>

            <div className='grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2'>
                {AUDIT_STATUS_STAGES.map((stage, index) => {
                    const isDone = index <= activeIndex
                    const isCurrent = index === activeIndex

                    return (
                        <div key={stage} className='flex flex-col items-center text-center gap-1'>
                            <div
                                className={`size-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors ${
                                    isCurrent
                                        ? 'bg-[var(--erp-indigo)] text-white border-[var(--erp-indigo)]'
                                        : isDone
                                          ? 'bg-[#047857] text-white border-[#047857]'
                                          : 'bg-white text-slate-600 border-[var(--erp-line-strong)]'
                                }`}
                            >
                                {isDone && !isCurrent ? 'Done' : index + 1}
                            </div>
                            <span className={`text-xs leading-tight ${isCurrent ? 'text-[var(--erp-indigo)] font-semibold' : 'text-[var(--erp-slate)]'}`}>
                                {stage}
                            </span>
                            {index < AUDIT_STATUS_STAGES.length - 1 && (
                                <span className='hidden lg:block text-[var(--erp-line-strong)] text-xs mt-1'>↓</span>
                            )}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default AuditStatusProgress
