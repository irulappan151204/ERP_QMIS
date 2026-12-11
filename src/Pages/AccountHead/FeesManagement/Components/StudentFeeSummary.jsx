import React from 'react'
import { formatCurrency } from '../../financeDomain/financeHelpers'

const StudentFeeSummary = ({ summary }) => {
    const cards = [
        { label: 'Total Fee', value: summary.totalFee },
        { label: 'Concession', value: summary.totalConcession },
        { label: 'Fine', value: summary.totalFine },
        { label: 'Net Payable', value: summary.netPayable, emphasize: true },
        { label: 'Paid', value: summary.paid, tone: 'success' },
        { label: 'Outstanding', value: summary.outstanding, tone: 'danger' },
    ]

    return (
        <div className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3'>
            {cards.map((card) => (
                <div key={card.label} className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                    <p className='text-xs text-slate-600'>{card.label}</p>
                    <p className={`text-lg font-semibold mt-1 ${
                        card.tone === 'success'
                            ? 'text-[#047857]'
                            : card.tone === 'danger'
                                ? 'text-[#DC2626]'
                                : card.emphasize
                                    ? 'text-[var(--erp-indigo)]'
                                    : 'text-[var(--erp-ink)]'
                    }`}>
                        {formatCurrency(card.value)}
                    </p>
                </div>
            ))}
        </div>
    )
}

export default StudentFeeSummary
