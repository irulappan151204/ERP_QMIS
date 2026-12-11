import React, { useState } from 'react'
import { Check, Search, X, XCircle } from 'lucide-react'
import {
    PENDING_REQUESTS,
    PENDING_SUMMARY,
    departmentBadgeColor,
} from '../approvalsData'
import {
    ApproveRejectActions,
    SummaryCards,
    TableCard,
    TablePagination,
    UserAvatar,
} from './ApprovalsShared'
import { tdClass, thClass } from './approvalStyles'

export const ReviewRequestModal = ({ request, isOpen, onClose }) => {
    if (!isOpen || !request?.detail) return null

    const { detail } = request

    return (
        <div role='dialog' aria-modal='true' className='fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto'>
            <div className='absolute inset-0 bg-black/40' onClick={onClose} aria-hidden='true' />

            <div className='relative z-10 w-full max-w-lg rounded-2xl bg-white shadow-xl'>
                <div className='flex items-center justify-between px-6 py-4 border-b border-[var(--erp-line)]'>
                    <h2 className='text-lg font-semibold text-[var(--erp-ink)]'>
                        Review request — {request.id}
                    </h2>
                    <button type='button' onClick={onClose} className='text-[var(--erp-slate)] hover:text-[#DC2626] transition-colors cursor-pointer' aria-label='Close modal'>
                        <X size={20} />
                    </button>
                </div>

                <div className='px-6 py-5 space-y-0'>
                    {[
                        ['Raised by', detail.raisedByFull],
                        ['Department', detail.department],
                        ['Claim type', detail.claimType],
                        ['Vehicle', detail.vehicle],
                        ['Amount claimed', detail.amount],
                        ['Submitted on', detail.submittedOn],
                    ].map(([label, value]) => (
                        <div key={label} className='flex items-center justify-between py-2.5 border-b border-[var(--erp-line)] text-sm'>
                            <span className='text-[var(--erp-slate)]'>{label}</span>
                            <span className='font-medium text-[var(--erp-ink)]'>{value}</span>
                        </div>
                    ))}
                    <div className='flex items-center justify-between py-2.5 border-b border-[var(--erp-line)] text-sm'>
                        <span className='text-[var(--erp-slate)]'>Supporting docs</span>
                        <button type='button' className='text-[var(--erp-indigo)] font-medium hover:underline cursor-pointer'>
                            {detail.document}
                        </button>
                    </div>

                    <div className='pt-4'>
                        <label className='text-sm font-medium text-slate-600'>Remarks (optional)</label>
                        <textarea
                            rows={2}
                            placeholder='Add a note for the record...'
                            className='w-full mt-2 text-sm border border-[var(--erp-line-strong)] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[var(--erp-indigo)] resize-none'
                        />
                    </div>
                </div>

                <div className='flex justify-end gap-3 px-6 py-4 border-t border-[var(--erp-line)]'>
                    <button
                        type='button'
                        onClick={onClose}
                        className='inline-flex items-center gap-2 text-sm font-medium text-[#DC2626] border border-[#DC2626] px-4 py-2 rounded-md hover:bg-[#DC2626] hover:text-white transition-colors cursor-pointer'
                    >
                        <XCircle size={16} />
                        Reject
                    </button>
                    <button
                        type='button'
                        onClick={onClose}
                        className='inline-flex items-center gap-2 bg-[#047857] text-white text-sm px-4 py-2 rounded-md hover:opacity-90 transition-colors cursor-pointer'
                    >
                        <Check size={16} />
                        Approve
                    </button>
                </div>
            </div>
        </div>
    )
}

const PendingTab = () => {
    const [reviewRequest, setReviewRequest] = useState(null)

    return (
        <div className='space-y-6'>
            <SummaryCards cards={PENDING_SUMMARY} />

            <TableCard
                title='Pending approval requests'
                filters={(
                    <div className='flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3'>
                        <div className='relative min-w-[160px]'>
                            <Search size={16} className='absolute left-3 top-1/2 -translate-y-1/2 text-slate-600' />
                            <input type='text' placeholder='Search request / staff...' className='w-full text-sm border border-[var(--erp-line-strong)] rounded-md pl-9 pr-3 py-2' />
                        </div>
                        <select className='text-sm border border-[var(--erp-line-strong)] rounded-md px-3 py-2 min-w-[140px]'>
                            <option>All Departments</option>
                            <option>Transport</option>
                            <option>Academics</option>
                            <option>Admin</option>
                            <option>Facilities</option>
                        </select>
                        <select className='text-sm border border-[var(--erp-line-strong)] rounded-md px-3 py-2 min-w-[150px]'>
                            <option>All Types</option>
                            <option>Expense Claim</option>
                            <option>Concession / Waiver</option>
                            <option>Damage Repair</option>
                            <option>Procurement</option>
                        </select>
                    </div>
                )}
                footer={<TablePagination summary='16 pending of 82 total' />}
            >
                <table className='w-full text-sm text-left mt-4 tabular-nums'>
                    <thead className='text-xs bg-[var(--erp-canvas)] whitespace-nowrap rounded-lg'>
                        <tr>
                            <th className={`${thClass} rounded-s-lg`}>Request ID</th>
                            <th className={thClass}>Raised By</th>
                            <th className={thClass}>Department</th>
                            <th className={thClass}>Type</th>
                            <th className={thClass}>Amount</th>
                            <th className={thClass}>Raised On</th>
                            <th className={`${thClass} rounded-e-lg`}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {PENDING_REQUESTS.map((row) => (
                            <tr key={row.id} className='border-b border-[var(--erp-line)] hover:bg-slate-50'>
                                <td className={`${tdClass} rounded-s-lg font-mono text-xs text-[var(--erp-ink)]`}>{row.id}</td>
                                <td className={tdClass}>
                                    <UserAvatar initials={row.initials} name={row.raisedBy} />
                                </td>
                                <td className={tdClass}>
                                    <span className={`px-2 py-1 rounded-lg text-xs font-semibold ${departmentBadgeColor[row.department]}`}>
                                        {row.department}
                                    </span>
                                </td>
                                <td className={tdClass}>{row.type}</td>
                                <td className={`${tdClass} font-semibold text-[var(--erp-ink)]`}>{row.amount}</td>
                                <td className={tdClass}>{row.raisedOn}</td>
                                <td className={`${tdClass} rounded-e-lg`}>
                                    <ApproveRejectActions
                                        onReview={row.detail ? () => setReviewRequest(row) : undefined}
                                    />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </TableCard>

            <ReviewRequestModal
                request={reviewRequest}
                isOpen={Boolean(reviewRequest)}
                onClose={() => setReviewRequest(null)}
            />
        </div>
    )
}

export default PendingTab
