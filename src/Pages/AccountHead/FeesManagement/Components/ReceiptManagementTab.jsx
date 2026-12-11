import React, { useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import ReactECharts from 'echarts-for-react'
import {
    AlertTriangle,
    Ban,
    ChevronLeft,
    ChevronRight,
    FileText,
    Filter,
    MoreVertical,
    Receipt,
    Search,
    TrendingUp,
} from 'lucide-react'
import { useFinance } from '../../financeDomain/FinanceContext'
import { formatCurrency } from '../../financeDomain/financeHelpers'
import ViewRecordModal from '../../../../Common/CommonComponents/ViewRecordModal'
import {
    RECEIPT_ACTIVITY_LOG,
    RECEIPT_CLASSES,
    RECEIPT_DATE_RANGES,
    RECEIPT_GENERATION_TREND,
    RECEIPT_PAYMENT_FILTERS,
    RECEIPT_PAYMENT_MODES,
    RECEIPT_SUMMARY,
    RECEIPTS_REGISTER,
    REPRINT_REQUESTS,
    receiptStatusBadgeColor,
    reprintStatusBadgeColor,
} from '../feesManagementData'

const thClass = 'px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'
const tdClass = 'px-2 py-4 text-[var(--erp-slate)]'

const ICON_TONES = {
    info: 'bg-[#EEF2FF] text-[var(--erp-indigo)]',
    success: 'bg-[#EAF7EF] text-[#047857]',
    warning: 'bg-[#FF98001A] text-[#FF9800]',
    danger: 'bg-[#FDECEF] text-[#DC2626]',
}

const SUMMARY_ICONS = {
    'Total Receipts': Receipt,
    'Generated Today': FileText,
    'Cancelled Receipts': Ban,
    'Reprint Requests': AlertTriangle,
}

const ACTIVITY_DOT = {
    success: 'bg-[#047857]',
    info: 'bg-[var(--erp-indigo)]',
    danger: 'bg-[#DC2626]',
}

const Panel = ({ title, action, children, className = '' }) => (
    <div className={`bg-white rounded-2xl shadow-md p-4 h-full ${className}`}>
        <div className='flex justify-between items-center mb-4 gap-3'>
            <h3 className='text-base font-semibold text-[var(--erp-ink)]'>{title}</h3>
            {action}
        </div>
        {children}
    </div>
)

const ReceiptManagementTab = () => {
    const [paymentPeriod, setPaymentPeriod] = useState('Monthly')
    const [reprintRequests, setReprintRequests] = useState(REPRINT_REQUESTS)
    const [viewAllRequestsModal, setViewAllRequestsModal] = useState(false)
    const { receipts, students } = useFinance()

    const handleApproveReprint = (reprintId) => {
        setReprintRequests((prev) =>
            prev.map((r) => (r.id === reprintId ? { ...r, status: 'APPROVED' } : r))
        )
        const req = reprintRequests.find((r) => r.id === reprintId)
        toast.success(`Reprint request ${reprintId} for receipt ${req?.receiptNo || ''} approved`)
    }
    const liveRows = receipts.map((item) => {
        const student = students.find((row) => row.id === item.studentId)
        return {
            id: item.id,
            receiptNo: item.receiptNo,
            student: student?.name ?? 'Student',
            studentId: student?.admissionNo ?? item.studentId,
            initials: student?.initials ?? 'ST',
            avatarColor: 'bg-[var(--erp-indigo)]',
            className: item.className || `${student?.className ?? ''}-${student?.section ?? ''}`,
            feeHeads: (item.feeHeads || []).join(', '),
            amount: formatCurrency(item.amountPaid),
            status: item.status === 'Issued' ? 'Generated' : item.status,
        }
    })

    const generationTrendOption = useMemo(() => ({
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
        grid: { left: 36, right: 16, top: 16, bottom: 32 },
        xAxis: {
            type: 'category',
            data: RECEIPT_GENERATION_TREND.labels,
            axisLine: { lineStyle: { color: '#E0E0E0' } },
            axisLabel: { color: '#667085', fontSize: 11 },
        },
        yAxis: {
            type: 'value',
            axisLabel: { color: '#667085', fontSize: 11 },
            splitLine: { lineStyle: { color: '#F2F4F7' } },
        },
        series: [{
            type: 'bar',
            data: RECEIPT_GENERATION_TREND.values.map((value, index) => ({
                value,
                itemStyle: {
                    color: index === RECEIPT_GENERATION_TREND.values.length - 1 ? '#515DEF' : '#B4C4FF',
                    borderRadius: [4, 4, 0, 0],
                },
            })),
            barWidth: 24,
        }],
    }), [])

    const paymentModesOption = useMemo(() => ({
        tooltip: { trigger: 'item', formatter: '{b}: {d}%' },
        series: [{
            type: 'pie',
            radius: ['58%', '78%'],
            center: ['50%', '50%'],
            avoidLabelOverlap: true,
            label: { show: false },
            labelLine: { show: false },
            data: RECEIPT_PAYMENT_MODES.map((mode) => ({
                value: mode.percent,
                name: mode.name,
                itemStyle: { color: mode.color },
            })),
        }],
        graphic: [{
            type: 'text',
            left: 'center',
            top: 'middle',
            style: {
                text: '1,022\nTOTAL',
                textAlign: 'center',
                fill: '#1E1E1E',
                fontSize: 13,
                fontWeight: 700,
                lineHeight: 18,
                fontFamily: 'Inter',
            },
        }],
    }), [])

    return (
        <div className='space-y-6'>
            <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4'>
                {RECEIPT_SUMMARY.map((card) => {
                    const Icon = SUMMARY_ICONS[card.label] ?? Receipt
                    return (
                        <div key={card.label} className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                            <div className='flex items-start justify-between gap-2 mb-3'>
                                <div className={`p-2 rounded-xl ${ICON_TONES[card.iconTone]}`}>
                                    <Icon size={18} />
                                </div>
                                {card.trend && (
                                    <span className='inline-flex items-center gap-1 text-xs font-semibold text-[#047857] bg-[#EAF7EF] px-2 py-0.5 rounded-full'>
                                        <TrendingUp size={12} />
                                        {card.trend}
                                    </span>
                                )}
                                {card.badge && (
                                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                                        card.badgeTone === 'success'
                                            ? 'bg-[#EAF7EF] text-[#047857]'
                                            : card.badgeTone === 'warning'
                                                ? 'bg-[#FF98001A] text-[#FF9800]'
                                                : 'bg-[#FDECEF] text-[#DC2626]'
                                    }`}>
                                        {card.badge}
                                    </span>
                                )}
                            </div>
                            <p className='text-xs text-slate-600'>{card.label}</p>
                            <p className='text-xl font-semibold text-[var(--erp-ink)] mt-1'>{card.value}</p>
                            {card.sub && <p className='text-xs text-[var(--erp-slate)] mt-1'>{card.sub}</p>}
                        </div>
                    )
                })}
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                <Panel
                    title='Receipt Generation Trend'
                    action={(
                        <select className='text-xs border border-[var(--erp-line-strong)] rounded-md px-2 py-1 text-[var(--erp-slate)]'>
                            <option>Current Month</option>
                        </select>
                    )}
                >
                    <ReactECharts option={generationTrendOption} style={{ height: 240 }} opts={{ renderer: 'svg' }} />
                </Panel>

                <Panel
                    title='Payment Modes'
                    action={(
                        <div className='flex items-center gap-1'>
                            {['Daily', 'Weekly', 'Monthly'].map((period) => (
                                <button
                                    key={period}
                                    type='button'
                                    onClick={() => setPaymentPeriod(period)}
                                    className={`text-xs px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                                        paymentPeriod === period
                                            ? 'bg-[var(--erp-indigo)] text-white'
                                            : 'text-[var(--erp-slate)] hover:bg-[#EEF2FF] hover:text-[var(--erp-indigo)]'
                                    }`}
                                >
                                    {period}
                                </button>
                            ))}
                        </div>
                    )}
                >
                    <div className='flex items-center gap-4'>
                        <div className='flex-1 min-w-0'>
                            <ReactECharts option={paymentModesOption} style={{ height: 220 }} opts={{ renderer: 'svg' }} />
                        </div>
                        <div className='space-y-3 shrink-0 pr-2'>
                            {RECEIPT_PAYMENT_MODES.map((mode) => (
                                <div key={mode.name} className='flex items-center gap-2 text-sm'>
                                    <span className='size-2.5 rounded-full shrink-0' style={{ backgroundColor: mode.color }} />
                                    <span className='text-[var(--erp-slate)]'>{mode.name}</span>
                                    <span className='font-semibold text-[var(--erp-ink)]'>{mode.percent}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </Panel>
            </div>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <div className='flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 mb-4'>
                    <h3 className='text-base font-semibold text-[var(--erp-ink)]'>Receipt Register</h3>
                    <div className='flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3'>
                        <div className='relative min-w-[180px]'>
                            <Search size={16} className='absolute left-3 top-1/2 -translate-y-1/2 text-slate-600' />
                            <input
                                type='text'
                                placeholder='Filter student...'
                                className='w-full text-sm border border-[var(--erp-line-strong)] rounded-md pl-9 pr-3 py-2'
                            />
                        </div>
                        <select className='text-sm border border-[var(--erp-line-strong)] rounded-md px-3 py-2 min-w-[120px]'>
                            {RECEIPT_CLASSES.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>
                        <select className='text-sm border border-[var(--erp-line-strong)] rounded-md px-3 py-2 min-w-[120px]'>
                            {RECEIPT_DATE_RANGES.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>
                        <select className='text-sm border border-[var(--erp-line-strong)] rounded-md px-3 py-2 min-w-[130px]'>
                            {RECEIPT_PAYMENT_FILTERS.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>
                        <button
                            type='button'
                            className='size-10 flex items-center justify-center border border-[var(--erp-line-strong)] rounded-xl text-[var(--erp-slate)] hover:text-[var(--erp-indigo)] hover:border-[var(--erp-indigo)] transition-colors cursor-pointer'
                            aria-label='Filter receipts'
                        >
                            <Filter size={16} />
                        </button>
                    </div>
                </div>

                <div className='relative overflow-x-auto'>
                    <table className='w-full text-sm text-left tabular-nums'>
                        <thead className='text-xs bg-[var(--erp-canvas)] whitespace-nowrap rounded-lg'>
                            <tr>
                                <th className={`${thClass} rounded-s-lg`}>Receipt #</th>
                                <th className={thClass}>Student Name</th>
                                <th className={thClass}>Class</th>
                                <th className={thClass}>Fee Heads</th>
                                <th className={thClass}>Amount</th>
                                <th className={thClass}>Status</th>
                                <th className={`${thClass} rounded-e-lg`}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[...liveRows, ...RECEIPTS_REGISTER].map((row) => (
                                <tr key={row.id} className='border-b border-[var(--erp-line)] hover:bg-slate-50'>
                                    <td className={`${tdClass} rounded-s-lg`}>
                                        <button type='button' className='text-[var(--erp-indigo)] font-medium hover:underline cursor-pointer'>
                                            {row.receiptNo}
                                        </button>
                                    </td>
                                    <td className={tdClass}>
                                        <div className='flex items-center gap-3'>
                                            <div className={`size-9 rounded-full ${row.avatarColor} text-white text-xs font-semibold flex items-center justify-center shrink-0`}>
                                                {row.initials}
                                            </div>
                                            <div>
                                                <p className='font-medium text-[var(--erp-ink)]'>{row.student}</p>
                                                <p className='text-xs'>{row.studentId}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className={tdClass}>{row.className}</td>
                                    <td className={tdClass}>{row.feeHeads}</td>
                                    <td className={`${tdClass} font-semibold text-[var(--erp-ink)]`}>{row.amount}</td>
                                    <td className={tdClass}>
                                        <span className={`px-2 py-1 rounded-lg text-xs font-semibold ${receiptStatusBadgeColor[row.status]}`}>
                                            {row.status}
                                        </span>
                                    </td>
                                    <td className={`${tdClass} rounded-e-lg`}>
                                        <button type='button' className='p-1.5 rounded-md hover:bg-[#EEF2FF] text-[var(--erp-slate)] hover:text-[var(--erp-indigo)] cursor-pointer' aria-label='Receipt actions'>
                                            <MoreVertical size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-4 pt-2'>
                    <p className='text-sm text-[var(--erp-slate)]'>Showing 1 to 10 of 1,022 receipts</p>
                    <div className='flex items-center gap-2'>
                        <button type='button' className='size-8 flex items-center justify-center rounded-xl border border-[#E2E8F0] text-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white transition-colors cursor-pointer'>
                            <ChevronLeft size={16} />
                        </button>
                        {[1, 2, 3].map((page) => (
                            <button
                                key={page}
                                type='button'
                                className={`size-8 flex items-center justify-center rounded-md text-sm font-medium cursor-pointer transition-colors ${
                                    page === 1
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

            <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                <Panel
                    title='Reprint Requests'
                    action={(
                        <button
                            type='button'
                            onClick={() => setViewAllRequestsModal(true)}
                            className='text-sm font-medium text-[var(--erp-indigo)] hover:opacity-80 cursor-pointer'
                        >
                            View All Requests
                        </button>
                    )}
                >
                    <div className='relative overflow-x-auto'>
                        <table className='w-full text-sm text-left tabular-nums'>
                            <thead className='text-xs bg-[var(--erp-canvas)] whitespace-nowrap rounded-lg'>
                                <tr>
                                    <th className={`${thClass} rounded-s-lg`}>Request ID</th>
                                    <th className={thClass}>Receipt No</th>
                                    <th className={thClass}>Reason</th>
                                    <th className={thClass}>Status</th>
                                    <th className={`${thClass} rounded-e-lg`}>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {reprintRequests.map((row) => (
                                    <tr key={row.id} className='border-b border-[var(--erp-line)] hover:bg-slate-50'>
                                        <td className={`${tdClass} rounded-s-lg font-medium text-[var(--erp-ink)]`}>{row.id}</td>
                                        <td className={`${tdClass} text-[var(--erp-indigo)]`}>{row.receiptNo}</td>
                                        <td className={tdClass}>{row.reason}</td>
                                        <td className={tdClass}>
                                            <span className={`px-2 py-1 rounded-lg text-xs font-semibold ${reprintStatusBadgeColor[row.status]}`}>
                                                {row.status}
                                            </span>
                                        </td>
                                        <td className={`${tdClass} rounded-e-lg`}>
                                            {row.status === 'PENDING' ? (
                                                <button
                                                    type='button'
                                                    onClick={() => handleApproveReprint(row.id)}
                                                    className='text-sm font-medium text-[var(--erp-indigo)] hover:underline cursor-pointer'
                                                >
                                                    Approve
                                                </button>
                                            ) : (
                                                <span className='text-xs text-[var(--erp-slate)]'>—</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Panel>

                <Panel title='Recent Activity Log'>
                    <div className='space-y-4'>
                        {RECEIPT_ACTIVITY_LOG.map((item, index) => (
                            <div key={item.id} className='flex gap-3'>
                                <div className='flex flex-col items-center shrink-0'>
                                    <span className={`size-2.5 rounded-full mt-1.5 ${ACTIVITY_DOT[item.tone]}`} />
                                    {index < RECEIPT_ACTIVITY_LOG.length - 1 && (
                                        <span className='w-px flex-1 bg-[#E2E8F0] mt-1 min-h-[24px]' />
                                    )}
                                </div>
                                <div className='pb-1'>
                                    <p className='text-sm text-[var(--erp-ink)]'>{item.message}</p>
                                    <p className='text-xs text-[var(--erp-slate)] mt-1'>
                                        {item.time}
                                        {' · '}
                                        {item.actor}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Panel>
            </div>

            <ViewRecordModal
                isOpen={viewAllRequestsModal}
                onClose={() => setViewAllRequestsModal(false)}
                data={reprintRequests.map((r) => ({
                    requestId: r.id,
                    receiptNo: r.receiptNo,
                    reason: r.reason,
                    status: r.status,
                    requestedBy: r.requestedBy || 'Front Office / Cashier'
                }))}
                title='All Fee Receipt Reprint Requests'
            />
        </div>
    )
}

export default ReceiptManagementTab
