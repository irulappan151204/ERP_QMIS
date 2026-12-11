import React from 'react'
import { Check } from 'lucide-react'
import { FEE_INSTALLMENT_STATUSES, installmentStatusBadgeColor } from '../../financeDomain/financeConstants'
import { formatCurrency } from '../../financeDomain/financeHelpers'

const Row = ({ label, value, muted }) => (
    <div className='flex items-center justify-between text-sm py-1'>
        <span className='text-[var(--erp-slate)]'>{label}</span>
        <span className={muted ? 'text-[var(--erp-slate)]' : 'font-medium text-[var(--erp-ink)]'}>{value}</span>
    </div>
)

const FeeInstallmentCard = ({
    installment,
    selected,
    onToggle,
    partialAmount,
    onPartialAmountChange,
    allowPartial,
}) => {
    const isPaid = installment.status === FEE_INSTALLMENT_STATUSES.PAID
        || installment.status === FEE_INSTALLMENT_STATUSES.WAIVED
        || installment.status === FEE_INSTALLMENT_STATUSES.CANCELLED
    const disabled = isPaid || !installment.payable

    return (
        <div className={`rounded-2xl border p-4 transition-colors ${
            isPaid
                ? 'border-[#4CAF5033] bg-[#4CAF500A]'
                : selected
                    ? 'border-[var(--erp-indigo)] bg-[#515DEF08]'
                    : 'border-[var(--erp-canvas)] bg-white'
        }`}>
            <div className='flex items-start justify-between gap-3 mb-3'>
                <label className={`inline-flex items-center gap-2 ${disabled ? 'cursor-not-allowed opacity-70' : 'cursor-pointer'}`}>
                    <input
                        type='checkbox'
                        checked={isPaid ? true : selected}
                        disabled={disabled}
                        onChange={() => onToggle(installment)}
                        className='size-4 accent-[var(--erp-indigo)]'
                    />
                    <span className='font-semibold text-[var(--erp-ink)]'>{installment.feeHead}</span>
                </label>
                <span className={`px-2 py-1 rounded-lg text-xs font-semibold ${installmentStatusBadgeColor[installment.status]}`}>
                    {installment.status.replaceAll('_', ' ')}
                </span>
            </div>

            {isPaid ? (
                <div className='space-y-1'>
                    <Row label='Concession' value={formatCurrency(installment.concessionAmount)} />
                    <Row label='Fee Amount' value={formatCurrency(installment.feeAmount)} />
                    <Row label='Net Amount (After concession)' value={formatCurrency(installment.netAmount)} />
                    <Row label='Pay Status' value='PAID' />
                    <Row label='Paid Amount' value={formatCurrency(installment.paidAmount)} />
                    <Row label='Balance Amount' value={formatCurrency(0)} />
                </div>
            ) : (
                <div className='space-y-1'>
                    <Row label='Concession' value={formatCurrency(installment.concessionAmount)} />
                    <Row label='Fee Amount' value={formatCurrency(installment.feeAmount)} />
                    <Row label='Net Amount' value={formatCurrency(installment.netAmount)} />
                    <Row label='Paid Amount' value={formatCurrency(installment.paidAmount)} />
                    <Row label='Balance Amount' value={formatCurrency(installment.balanceAmount)} />
                    <Row label='Late Fee' value={formatCurrency(installment.fineAmount)} />
                    {allowPartial && selected && (
                        <div className='pt-2'>
                            <label className='block text-xs text-[var(--erp-slate)] mb-1'>Collect amount</label>
                            <input
                                type='number'
                                min={1}
                                max={installment.balanceAmount}
                                value={partialAmount ?? installment.balanceAmount}
                                onChange={(event) => onPartialAmountChange(installment.id, event.target.value)}
                                className='w-full text-sm border border-[var(--erp-line-strong)] rounded-xl px-3 py-2 focus:outline-none focus:border-[var(--erp-indigo)]'
                            />
                            <p className='text-xs text-slate-600 mt-1'>
                                Pay full outstanding or enter a partial amount up to {formatCurrency(installment.balanceAmount)}.
                            </p>
                        </div>
                    )}
                </div>
            )}

            {isPaid && (
                <p className='mt-3 text-xs text-[#047857] inline-flex items-center gap-1'>
                    <Check size={12} /> Settled — not included in Pay Now
                </p>
            )}
        </div>
    )
}

export default FeeInstallmentCard
