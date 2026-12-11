import React from 'react'
import { Eye, X } from 'lucide-react'
import { paymentModeLabel } from '../../financeDomain/financeConstants'
import { formatCurrency, formatDisplayDate } from '../../financeDomain/financeHelpers'

const PaymentHistoryDrawer = ({ isOpen, onClose, receipts, onViewReceipt }) => {
    if (!isOpen) return null

    return (
        <div role='dialog' aria-modal='true' className='fixed inset-0 z-50 flex justify-end overflow-y-auto'>
            <div className='absolute inset-0 bg-black/40' onClick={onClose} aria-hidden='true' />
            <div className='relative z-10 w-full max-w-xl h-full bg-white shadow-xl p-5 overflow-y-auto'>
                <div className='flex items-center justify-between mb-4'>
                    <h3 className='text-lg font-semibold text-[var(--erp-ink)]'>Payment history</h3>
                    <button type='button' onClick={onClose} className='text-[var(--erp-slate)] hover:text-[#DC2626] cursor-pointer' aria-label='Close'>
                        <X size={20} />
                    </button>
                </div>
                <div className='overflow-x-auto'>
                    <table className='w-full text-sm text-left min-w-[640px] tabular-nums'>
                        <thead className='text-xs bg-[var(--erp-canvas)]'>
                            <tr>
                                <th className='px-2 py-3'>Date</th>
                                <th className='px-2 py-3'>Receipt No.</th>
                                <th className='px-2 py-3'>Fee Head</th>
                                <th className='px-2 py-3'>Amount</th>
                                <th className='px-2 py-3'>Mode</th>
                                <th className='px-2 py-3'>Status</th>
                                <th className='px-2 py-3'>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {receipts.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className='px-2 py-6 text-center text-[var(--erp-slate)]'>No payments yet.</td>
                                </tr>
                            ) : receipts.map((row) => (
                                <tr key={row.id} className='border-b border-[var(--erp-line)]'>
                                    <td className='px-2 py-3'>{formatDisplayDate(row.paymentDate)}</td>
                                    <td className='px-2 py-3 font-mono text-xs text-[var(--erp-indigo)]'>{row.receiptNo}</td>
                                    <td className='px-2 py-3'>{(row.feeHeads || []).join(', ')}</td>
                                    <td className='px-2 py-3 font-medium'>{formatCurrency(row.amountPaid)}</td>
                                    <td className='px-2 py-3'>{paymentModeLabel(row.paymentMode)}</td>
                                    <td className='px-2 py-3'>{row.status}</td>
                                    <td className='px-2 py-3'>
                                        <button type='button' onClick={() => onViewReceipt(row)} className='text-[var(--erp-indigo)] cursor-pointer'>
                                            <Eye size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default PaymentHistoryDrawer
