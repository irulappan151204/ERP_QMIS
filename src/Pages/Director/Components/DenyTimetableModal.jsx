import React, { useEffect, useState } from 'react'
import { X } from 'lucide-react'

const DenyTimetableModal = ({
    open,
    onClose,
    onConfirm,
    title = 'Deny Timetable',
    itemLabel = '',
}) => {
    const [reason, setReason] = useState('')

    useEffect(() => {
        if (!open) {
            setReason('')
        }
    }, [open])

    if (!open) return null

    const handleConfirm = () => {
        const trimmed = reason.trim()
        if (!trimmed) return
        onConfirm(trimmed)
        setReason('')
    }

    return (
        <div role='dialog' aria-modal='true' className='fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto'>
            <div className='absolute inset-0 bg-black/40' onClick={onClose} aria-hidden='true' />

            <div className='relative z-10 w-full max-w-lg rounded-xl bg-white shadow-lg p-5'>
                <div className='flex justify-between items-start mb-4'>
                    <div>
                        <h3 className='text-xl font-semibold text-[var(--erp-ink)]'>{title}</h3>
                        {itemLabel && (
                            <p className='text-sm text-[var(--erp-slate)] mt-1'>{itemLabel}</p>
                        )}
                    </div>
                    <button
                        type='button'
                        onClick={onClose}
                        className='hover:text-red-500 cursor-pointer'
                        aria-label='Close'
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className='flex flex-col gap-y-2'>
                    <label htmlFor='rejection-reason' className='text-sm font-medium text-[var(--erp-ink)]'>
                        Rejection Reason <span className='text-[#980E0F]'>*</span>
                    </label>
                    <textarea
                        id='rejection-reason'
                        rows={4}
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder='Enter the reason for denying this timetable...'
                        className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-xl px-3 py-2 w-full resize-none focus:outline-none focus:border-[var(--erp-indigo)]'
                    />
                </div>

                <div className='flex gap-x-4 mt-6'>
                    <button
                        type='button'
                        onClick={onClose}
                        className='bg-white text-slate-700 text-sm font-semibold text-center px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 hover:text-slate-900 transition-colors duration-200 cursor-pointer w-full'
                    >
                        Cancel
                    </button>
                    <button
                        type='button'
                        onClick={handleConfirm}
                        disabled={!reason.trim()}
                        className='bg-[#DC2626] text-white text-sm text-center px-4 py-2.5 rounded-md border border-[#980E0F] hover:opacity-90 transition-colors duration-200 cursor-pointer w-full disabled:opacity-50 disabled:cursor-not-allowed'
                    >
                        Confirm Deny
                    </button>
                </div>
            </div>
        </div>
    )
}

export default DenyTimetableModal
