import React from 'react'
import { Cloud, CloudOff } from 'lucide-react'
import { formatRelativeTime } from '../executeAuditData'

const StickyAuditFooter = ({ scores, progress, findings, lastSavedAt, onSaveDraft, onSubmit }) => (
    <div className='fixed bottom-0 left-0 right-0 lg:left-[280px] bg-white/95 backdrop-blur-md border-t border-[#E0E0E0] shadow-[0_-4px_20px_rgba(0,0,0,0.08)] px-4 sm:px-6 py-3 z-30'>
        <div className='flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3'>
            <div className='flex flex-wrap items-center gap-x-5 gap-y-2'>
                <div>
                    <p className='text-xs text-slate-600 uppercase'>Quality Score</p>
                    <p className='text-xl font-bold text-[var(--erp-indigo)] transition-colors duration-300'>{scores.overallQualityScore}%</p>
                </div>
                <div className='h-8 w-px bg-[#E0E0E0] hidden sm:block' />
                <div>
                    <p className='text-xs text-slate-600 uppercase'>Avg Rating</p>
                    <p className='text-base font-bold text-[var(--erp-indigo)]'>
                        {scores.averageRating ? `${scores.averageRating} / 5` : '— / 5'}
                    </p>
                </div>
                <div>
                    <p className='text-xs text-slate-600 uppercase'>Excellent</p>
                    <p className='text-base font-bold text-[#047857]'>{scores.excellent}</p>
                </div>
                <div>
                    <p className='text-xs text-slate-600 uppercase'>Critical</p>
                    <p className='text-base font-bold text-[#DC2626]'>{scores.critical}</p>
                </div>
                <div className='h-8 w-px bg-[#E0E0E0] hidden md:block' />
                <div>
                    <p className='text-xs text-slate-600 uppercase'>Questions Left</p>
                    <p className='text-base font-bold text-[var(--erp-slate)]'>{progress.unanswered}</p>
                </div>
                <div>
                    <p className='text-xs text-slate-600 uppercase'>Findings</p>
                    <p className='text-base font-bold text-[#DC2626]'>{findings.totalFindings}</p>
                </div>
                <div>
                    <p className='text-xs text-slate-600 uppercase'>Observations</p>
                    <p className='text-base font-bold text-[#FF9800]'>{findings.observationsRaised}</p>
                </div>
                <div className='flex items-center gap-1.5 text-xs text-[var(--erp-slate)]'>
                    {lastSavedAt ? <Cloud size={14} className='text-[#047857]' /> : <CloudOff size={14} />}
                    <span>{formatRelativeTime(lastSavedAt)}</span>
                </div>
            </div>

            <div className='flex gap-3 shrink-0'>
                <button
                    type='button'
                    onClick={onSaveDraft}
                    className='flex-1 xl:flex-none bg-white text-[var(--erp-indigo)] text-sm px-6 py-2.5 rounded-lg border border-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white transition-colors duration-200 cursor-pointer'
                >
                    Save Draft
                </button>
                <button
                    type='button'
                    onClick={onSubmit}
                    className='flex-1 xl:flex-none bg-[var(--erp-indigo)] text-white text-sm px-6 py-2.5 rounded-lg hover:opacity-90 transition-colors duration-200 cursor-pointer shadow-sm'
                >
                    Submit Audit
                </button>
            </div>
        </div>
    </div>
)

export default StickyAuditFooter
