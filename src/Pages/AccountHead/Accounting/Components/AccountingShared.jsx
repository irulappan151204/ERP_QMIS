import React from 'react'
import {
    BookOpen,
    ChevronLeft,
    ChevronRight,
    Landmark,
    Lock,
    Scale,
    Wallet,
} from 'lucide-react'

export const thClass = 'px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'
export const tdClass = 'px-2 py-4 text-[var(--erp-slate)]'

export const ICON_TONES = {
    info: 'bg-[#EEF2FF] text-[var(--erp-indigo)]',
    success: 'bg-[#EAF7EF] text-[#047857]',
    warning: 'bg-[#FF98001A] text-[#FF9800]',
    danger: 'bg-[#FDECEF] text-[#DC2626]',
}

const SUMMARY_ICON_MAP = {
    'Total Debits (YTD)': BookOpen,
    'Total Credits (YTD)': Scale,
    'Open Entries': BookOpen,
    'Last Closed Period': Lock,
    'Bank Balance (Statement)': Landmark,
    'Book Balance': BookOpen,
    'Unreconciled Difference': Scale,
    'Last Reconciled': Wallet,
    'Entries Today': BookOpen,
    'Total Receipts': Wallet,
    'Total Payments': Wallet,
    'Net for the Day': Scale,
    "Today's Cash Collection": Wallet,
    "Today's Cash Expenses": Wallet,
    'Total Offline Transactions': BookOpen,
    'Opening & Closing Cash Balance': Scale,
    'Online Transactions': BookOpen,
    'UPI Collections': Wallet,
    'Card / Net Banking': Landmark,
    'Failed / Reversed': Scale,
    'Online Collections': Wallet,
    'Online Expenses': Wallet,
    'Successful Transactions': BookOpen,
    'Failed Transactions': Scale,
    'Total Debit': BookOpen,
    'Total Credit': Scale,
    'Running Balance': Scale,
    'Posted Entries': BookOpen,
    'Opening Cash': Wallet,
    'Cash Received': Wallet,
    'Cash Paid': Wallet,
    'Closing Cash': Scale,
    'Opening Bank Balance': Landmark,
    'Total Deposits': Wallet,
    'Total Withdrawals': Wallet,
    'Total Accounts': BookOpen,
    Assets: Landmark,
    Liabilities: Scale,
    'Income & Expenses': Wallet,
    'Draft Vouchers': BookOpen,
    'Posted Vouchers': BookOpen,
    'Pending Approval': Scale,
    'Total Adjustments': Scale,
    'Matched Entries': BookOpen,
    'Unmatched Entries': Scale,
    'Pending Reconciliation': Scale,
    'Difference Amount': Scale,
    'Opening Balance': Wallet,
    'Closing Balance': Scale,
    'Deposits / Credits': Wallet,
    'Withdrawals / Debits': Wallet,
}

export const Panel = ({ title, action, children, className = '' }) => (
    <div className={`bg-white rounded-2xl shadow-md p-4 h-full ${className}`}>
        <div className='flex justify-between items-center mb-4 gap-3'>
            <h3 className='text-base font-semibold text-[var(--erp-ink)]'>{title}</h3>
            {action}
        </div>
        {children}
    </div>
)

export const SummaryCards = ({ cards }) => (
    <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4'>
        {cards.map((card) => {
            const Icon = SUMMARY_ICON_MAP[card.label] ?? BookOpen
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

export const AccountTree = ({ rows }) => (
    <div className='space-y-0'>
        {rows.map((row) => (
            <div
                key={row.label}
                className={`flex items-center justify-between py-2.5 border-b border-[var(--erp-line)] last:border-b-0 text-sm ${
                    row.head ? 'font-semibold text-[var(--erp-ink)]' : 'pl-4 text-[var(--erp-slate)]'
                }`}
            >
                <span>{row.label}</span>
                <span className={row.head ? 'text-[var(--erp-ink)]' : ''}>{row.amount}</span>
            </div>
        ))}
    </div>
)

export const TablePagination = ({ summary, pages = [1, 2, 3], activePage = 1, action }) => (
    <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-4 pt-2'>
        <p className='text-sm text-[var(--erp-slate)]'>{summary}</p>
        <div className='flex items-center gap-3'>
            {action}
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
