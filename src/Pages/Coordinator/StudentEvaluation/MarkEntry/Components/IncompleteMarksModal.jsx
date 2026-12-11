import React from 'react'
import { AlertTriangle, X } from 'lucide-react'

const IncompleteMarksModal = ({ open, onClose, stats }) => {
    if (!open) return null

    return (
        <div role='dialog' aria-modal='true' className='fixed inset-0 z-500 flex items-center justify-center p-4 overflow-y-auto'>
            <div className='absolute inset-0 bg-black/40' onClick={onClose} />
            <div className='relative z-10 w-full max-w-md rounded-2xl bg-white shadow-lg overflow-hidden'>
                <div className='flex justify-between items-start px-5 py-4 border-b border-[var(--erp-line)]'>
                    <div className='flex items-start gap-3'>
                        <div className='w-10 h-10 rounded-full bg-[#FF980033] flex items-center justify-center shrink-0'>
                            <AlertTriangle size={20} className='text-[#FF9800]' />
                        </div>
                        <div>
                            <h3 className='text-lg font-semibold text-[var(--erp-ink)]'>Incomplete Mark Entry</h3>
                            <p className='text-sm text-[var(--erp-slate)] mt-1'>
                                Please enter marks or mark students as absent before submitting.
                            </p>
                        </div>
                    </div>
                    <button
                        type='button'
                        onClick={onClose}
                        className='p-1 rounded-lg hover:bg-[var(--erp-canvas)] text-[var(--erp-slate)] cursor-pointer'
                    >
                        <X size={18} />
                    </button>
                </div>

                <div className='px-5 py-4 space-y-3'>
                    <div className='rounded-xl border border-[#FF980033] bg-[#FF98000D] p-4 text-sm text-[var(--erp-slate)]'>
                        <strong className='text-[#FF9800]'>{stats.pending} student{stats.pending !== 1 ? 's' : ''}</strong>
                        {' '}have no marks entered.
                    </div>
                    <div className='grid grid-cols-2 gap-3 text-sm'>
                        <div className='rounded-lg bg-[var(--erp-canvas)] border border-[var(--erp-line)] p-3'>
                            <span className='text-slate-600'>Total Students</span>
                            <p className='text-lg font-semibold text-[var(--erp-ink)] mt-1'>{stats.totalStudents}</p>
                        </div>
                        <div className='rounded-lg bg-[var(--erp-canvas)] border border-[var(--erp-line)] p-3'>
                            <span className='text-slate-600'>Marks Entered</span>
                            <p className='text-lg font-semibold text-[var(--erp-ink)] mt-1'>{stats.marksEntered}</p>
                        </div>
                        <div className='rounded-lg bg-[var(--erp-canvas)] border border-[var(--erp-line)] p-3'>
                            <span className='text-slate-600'>Absent</span>
                            <p className='text-lg font-semibold text-[var(--erp-ink)] mt-1'>{stats.absent}</p>
                        </div>
                        <div className='rounded-lg bg-[var(--erp-canvas)] border border-[var(--erp-line)] p-3'>
                            <span className='text-slate-600'>Pending</span>
                            <p className='text-lg font-semibold text-[#FF9800] mt-1'>{stats.pending}</p>
                        </div>
                    </div>
                </div>

                <div className='px-5 py-4 border-t border-[var(--erp-line)] bg-[var(--erp-canvas)]'>
                    <button
                        type='button'
                        onClick={onClose}
                        className='w-full bg-[var(--erp-indigo)] text-white text-sm py-2.5 rounded-lg hover:opacity-90 transition-opacity cursor-pointer'
                    >
                        Continue Entering Marks
                    </button>
                </div>
            </div>
        </div>
    )
}

export default IncompleteMarksModal
