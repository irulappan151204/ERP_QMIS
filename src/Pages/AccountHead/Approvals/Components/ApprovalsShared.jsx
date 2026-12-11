import React from 'react'
import {
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    Clock,
    ShieldCheck,
    XCircle,
} from 'lucide-react'

const ICON_TONES = {
    info: 'bg-[#EEF2FF] text-[var(--erp-indigo)]',
    success: 'bg-[#EAF7EF] text-[#047857]',
    warning: 'bg-[#FF98001A] text-[#FF9800]',
    danger: 'bg-[#FDECEF] text-[#DC2626]',
}

const SUMMARY_ICON_MAP = {
    'Pending Approvals': Clock,
    'Awaiting >48 hrs': Clock,
    'Approved This Month': CheckCircle2,
    'Rejected This Month': XCircle,
    'Avg. Approval Time': Clock,
    Disbursed: CheckCircle2,
    'Awaiting Payout': Clock,
    'Top Reason': XCircle,
    Resubmitted: Clock,
    'Rejection Rate': XCircle,
}

export const SummaryCards = ({ cards }) => (
    <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4'>
        {cards.map((card) => {
            const Icon = SUMMARY_ICON_MAP[card.label] ?? ShieldCheck
            return (
                <div key={card.label} className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                    <div className='flex items-start justify-between gap-2 mb-3'>
                        <div className={`p-2 rounded-xl ${ICON_TONES[card.iconTone]}`}>
                            <Icon size={18} />
                        </div>
                    </div>
                    <p className='text-xs text-slate-600'>{card.label}</p>
                    <p className='text-xl font-semibold text-[var(--erp-ink)] mt-1'>{card.value}</p>
                    {card.sub && (
                        <p className={`text-xs mt-1 ${
                            card.subTone === 'success'
                                ? 'text-[#047857] font-medium'
                                : card.subTone === 'danger'
                                    ? 'text-[#DC2626] font-medium'
                                    : 'text-[var(--erp-slate)]'
                        }`}>
                            {card.sub}
                        </p>
                    )}
                </div>
            )
        })}
    </div>
)

export const UserAvatar = ({ initials, name }) => (
    <div className='flex items-center gap-2'>
        <div className='size-6 rounded-full bg-[#EEF2FF] text-[var(--erp-indigo)] text-xs font-semibold flex items-center justify-center shrink-0'>
            {initials}
        </div>
        <span className='text-[var(--erp-ink)]'>{name}</span>
    </div>
)

export const TablePagination = ({ summary, pages = [1, 2, 3], activePage = 1 }) => (
    <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-4 pt-2'>
        <p className='text-sm text-[var(--erp-slate)]'>{summary}</p>
        <div className='flex items-center gap-2'>
            <button type='button' className='size-8 flex items-center justify-center rounded-xl border border-[#E2E8F0] text-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white transition-colors cursor-pointer'>
                <ChevronLeft size={16} />
            </button>
            {pages.map((page) => (
                <button
                    key={page}
                    type='button'
                    className={`size-8 flex items-center justify-center rounded-md text-sm font-medium cursor-pointer transition-colors ${
                        page === activePage
                            ? 'bg-[var(--erp-indigo)] text-white'
                            : 'border border-[#E2E8F0] text-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white'
                    }`}
                >
                    {page}
                </button>
            ))}
            <button type='button' className='size-8 flex items-center justify-center rounded-xl border border-[#E2E8F0] text-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white transition-colors cursor-pointer'>
                <ChevronRight size={16} />
            </button>
        </div>
    </div>
)

export const TableCard = ({ title, filters, children, footer }) => (
    <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs overflow-hidden'>
        <div className='flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 p-4 border-b border-[var(--erp-line)]'>
            <h3 className='text-base font-semibold text-[var(--erp-ink)]'>{title}</h3>
            {filters}
        </div>
        <div className='relative overflow-x-auto p-4 pt-0'>{children}</div>
        {footer && <div className='px-4 pb-4'>{footer}</div>}
    </div>
)

export const ApproveRejectActions = ({ onReview, onApprove, onReject }) => (
    <div className='flex items-center gap-2'>
        <button
            type='button'
            onClick={onReview ?? onApprove}
            className='size-8 flex items-center justify-center rounded-md border border-[#047857] bg-[#EAF7EF] text-[#047857] hover:bg-[#047857] hover:text-white transition-colors cursor-pointer'
            aria-label='Approve request'
        >
            <CheckCircle2 size={16} />
        </button>
        <button
            type='button'
            onClick={onReject}
            className='size-8 flex items-center justify-center rounded-md border border-[#DC2626] bg-[#FDECEF] text-[#DC2626] hover:bg-[#DC2626] hover:text-white transition-colors cursor-pointer'
            aria-label='Reject request'
        >
            <XCircle size={16} />
        </button>
    </div>
)
