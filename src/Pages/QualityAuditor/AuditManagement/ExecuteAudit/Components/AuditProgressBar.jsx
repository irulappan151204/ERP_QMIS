import React from 'react'

const AuditProgressBar = ({ progress, scores }) => (
    <div className='bg-white rounded-2xl shadow-xs p-4 border border-[var(--erp-canvas)]'>
        <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3'>
            <div>
                <p className='text-xs font-semibold text-slate-600 uppercase tracking-wide'>Audit Progress</p>
                <p className='text-lg font-bold text-[var(--erp-ink)] mt-0.5'>
                    Questions <span className='text-[var(--erp-indigo)]'>{progress.answered}</span>
                    <span className='text-slate-600 font-normal'> / {progress.total}</span>
                    <span className='text-slate-600 font-normal text-sm ml-2'>Completed</span>
                </p>
            </div>
            <div className='flex gap-4 text-center'>
                <div>
                    <p className='text-xs text-slate-600 uppercase'>Quality Score</p>
                    <p className='text-2xl font-bold text-[var(--erp-indigo)] transition-colors duration-500'>{scores.overallQualityScore}%</p>
                </div>
                <div>
                    <p className='text-xs text-slate-600 uppercase'>Avg Rating</p>
                    <p className='text-lg font-bold text-[var(--erp-indigo)]'>
                        {scores.averageRating ? `${scores.averageRating} / 5` : '— / 5'}
                    </p>
                </div>
                <div>
                    <p className='text-xs text-slate-600 uppercase'>Excellent</p>
                    <p className='text-lg font-bold text-[#047857]'>{scores.excellent}</p>
                </div>
                <div>
                    <p className='text-xs text-slate-600 uppercase'>Critical</p>
                    <p className='text-lg font-bold text-[#DC2626]'>{scores.critical}</p>
                </div>
            </div>
        </div>
        <div className='relative h-3 bg-[var(--erp-canvas)] rounded-full overflow-hidden'>
            <div
                className='absolute left-0 top-0 h-full bg-[var(--erp-indigo)] rounded-full transition-[width] duration-500 ease-out'
                style={{ width: `${progress.progressPercent}%` }}
            />
        </div>
        <div className='flex justify-between mt-1.5 text-xs text-slate-600'>
            <span>{progress.progressPercent}% questions answered</span>
            <span>{progress.unanswered} remaining</span>
        </div>
    </div>
)

export default AuditProgressBar
