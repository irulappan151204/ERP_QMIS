import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { Download, FileText, ShieldCheck, X } from 'lucide-react'

const SectionLabel = ({ children }) => (
    <p className='text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2'>{children}</p>
)

const TRANSITION_MS = 300

const ConcessionDetailsOffcanvas = ({ isOpen, onClose, concession }) => {
    const [mounted, setMounted] = useState(false)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        if (isOpen && concession) {
            setMounted(true)
            const frame = requestAnimationFrame(() => {
                requestAnimationFrame(() => setVisible(true))
            })
            return () => cancelAnimationFrame(frame)
        }

        setVisible(false)
        const timer = window.setTimeout(() => setMounted(false), TRANSITION_MS)
        return () => window.clearTimeout(timer)
    }, [isOpen, concession])

    useEffect(() => {
        if (!mounted) return undefined

        const handleEscape = (event) => {
            if (event.key === 'Escape') onClose()
        }

        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', handleEscape)

        return () => {
            document.body.style.overflow = ''
            window.removeEventListener('keydown', handleEscape)
        }
    }, [mounted, onClose])

    if (!mounted || !concession) return null

    const initials = concession.student.split(' ').map((part) => part[0]).join('').slice(0, 2)

    return (
        <div role='dialog' aria-modal='true' aria-label='Concession details' className='fixed inset-0 z-[100] flex justify-end'>
            <div
                className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ease-out ${
                    visible ? 'opacity-100' : 'opacity-0'
                }`}
                onClick={onClose}
                aria-hidden='true'
            />

            <aside
                className={`relative z-10 w-full max-w-md h-full bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-out ${
                    visible ? 'translate-x-0' : 'translate-x-full'
                }`}
            >
                <div className='flex items-center justify-between px-5 py-4 border-b border-[var(--erp-line)] shrink-0'>
                    <h2 className='text-lg font-semibold text-[var(--erp-ink)]'>Concession Details</h2>
                    <button
                        type='button'
                        onClick={onClose}
                        className='text-[var(--erp-slate)] hover:text-[#DC2626] transition-colors cursor-pointer'
                        aria-label='Close concession details'
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className='flex-1 overflow-y-auto px-5 py-5 space-y-6'>
                    <div className='flex items-start gap-4'>
                        <div className={`size-14 rounded-xl ${concession.avatarColor} text-white text-lg font-semibold flex items-center justify-center shrink-0`}>
                            {initials}
                        </div>
                        <div className='min-w-0'>
                            <h3 className='text-xl font-semibold text-[var(--erp-ink)]'>{concession.student}</h3>
                            <p className='text-sm text-[var(--erp-slate)] mt-0.5'>
                                Roll: {concession.rollNumber} · {concession.studentId}
                            </p>
                            <span className='inline-block mt-2 text-xs font-medium px-2.5 py-1 rounded-full bg-[#EAF7EF] text-[#047857]'>
                                {concession.gradeSection}
                            </span>
                        </div>
                    </div>

                    <div>
                        <SectionLabel>Applied Concession</SectionLabel>
                        <div className='rounded-xl bg-[var(--erp-canvas)] border border-[var(--erp-canvas)] p-4 space-y-3'>
                            <div className='flex items-center justify-between gap-3 text-sm'>
                                <span className='text-[var(--erp-slate)]'>Type</span>
                                <span className='font-semibold text-[var(--erp-ink)]'>{concession.concessionType}</span>
                            </div>
                            <div className='flex items-center justify-between gap-3 text-sm'>
                                <span className='text-[var(--erp-slate)]'>Policy ID</span>
                                <span className='font-semibold text-[var(--erp-indigo)]'>{concession.policyId}</span>
                            </div>
                            <div className='flex items-center justify-between gap-3 text-sm'>
                                <span className='text-[var(--erp-slate)]'>Approval Date</span>
                                <span className='font-semibold text-[var(--erp-ink)]'>{concession.approvalDate}</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <SectionLabel>Financial Impact</SectionLabel>
                        <div className='grid grid-cols-2 gap-3'>
                            <div className='rounded-xl border border-[var(--erp-canvas)] bg-white p-4'>
                                <p className='text-xs font-semibold text-slate-600 uppercase tracking-wide'>Standard Fee</p>
                                <p className='text-lg font-semibold text-[var(--erp-ink)] mt-1'>{concession.originalAmount}</p>
                            </div>
                            <div className='rounded-xl border border-[#F3B8C2] bg-[#FDECEF] p-4'>
                                <p className='text-xs font-semibold text-[#DC2626] uppercase tracking-wide'>Total Savings</p>
                                <p className='text-lg font-semibold text-[#DC2626] mt-1'>{concession.totalSavings}</p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <SectionLabel>Supporting Documents</SectionLabel>
                        <div className='space-y-2'>
                            {concession.documents.map((doc) => (
                                <div
                                    key={doc.name}
                                    className='flex items-center gap-3 rounded-xl border border-[var(--erp-canvas)] px-3 py-3 hover:bg-slate-50 transition-colors'
                                >
                                    <div className={`size-9 rounded-lg flex items-center justify-center shrink-0 ${
                                        doc.icon === 'shield' ? 'bg-[#EEF2FF] text-[var(--erp-indigo)]' : 'bg-[var(--erp-canvas)] text-[var(--erp-slate)]'
                                    }`}>
                                        {doc.icon === 'shield' ? <ShieldCheck size={16} /> : <FileText size={16} />}
                                    </div>
                                    <p className='flex-1 text-sm font-medium text-[var(--erp-ink)] truncate'>{doc.name}</p>
                                    <button
                                        type='button'
                                        onClick={() => toast.info(`Downloading supporting document: ${doc.name}`)}
                                        className='text-[var(--erp-slate)] hover:text-[var(--erp-indigo)] cursor-pointer shrink-0'
                                        aria-label={`Download ${doc.name}`}
                                    >
                                        <Download size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className='shrink-0 border-t border-[var(--erp-line)] bg-[var(--erp-canvas)] px-5 py-4 space-y-3'>
                    <button
                        type='button'
                        onClick={onClose}
                        className='w-full text-sm font-medium text-[var(--erp-slate)] border border-[var(--erp-line-strong)] bg-white px-4 py-2.5 rounded-md hover:bg-slate-50 transition-colors cursor-pointer'
                    >
                        Close
                    </button>
                    <div className='flex gap-3'>
                        <button
                            type='button'
                            onClick={() => {
                                toast.success(`Concession ${concession.policyId || ''} renewed for ${concession.student}`.trim())
                                onClose?.()
                            }}
                            className='flex-1 bg-[var(--erp-indigo)] text-white text-sm font-medium px-4 py-2.5 rounded-xl hover:bg-[var(--erp-indigo-strong)] transition-colors cursor-pointer'
                        >
                            Renew Concession
                        </button>
                        <button
                            type='button'
                            onClick={() => {
                                toast.success(`Concession revoked for ${concession.student}`)
                                onClose?.()
                            }}
                            className='px-5 py-2.5 text-sm font-medium text-[#DC2626] border border-[#DC2626] rounded-md hover:bg-[#DC2626]/10 transition-colors cursor-pointer'
                        >
                            Revoke
                        </button>
                    </div>
                </div>
            </aside>
        </div>
    )
}

export default ConcessionDetailsOffcanvas
