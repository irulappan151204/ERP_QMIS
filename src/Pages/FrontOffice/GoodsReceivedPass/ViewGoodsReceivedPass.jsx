import React, { useEffect } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Printer } from 'lucide-react'
import SignatorySection from './Components/SignatorySection'
import {
    calculateTotalItems,
    formatDisplayTime,
    getGoodsReceivedPassById,
    statusBadgeColor,
} from './goodsReceivedPassData'

const ViewGoodsReceivedPass = () => {
    const { id } = useParams()
    const [searchParams] = useSearchParams()
    const navigate = useNavigate()
    const record = getGoodsReceivedPassById(id)

    useEffect(() => {
        if (searchParams.get('print') === '1' && record) {
            window.print()
        }
    }, [searchParams, record])

    if (!record) {
        return (
            <section>
                <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-8 text-center text-[var(--erp-slate)]'>
                    Goods received pass not found.
                </div>
            </section>
        )
    }

    const totalItems = calculateTotalItems(record.materials)

    return (
        <section className='space-y-6 print:space-y-4'>
            <div className='flex flex-wrap items-center gap-3 print:hidden'>
                <button type='button' onClick={() => navigate('/front-office/goods-received-pass-list')} className='inline-flex items-center gap-2 text-sm text-[var(--erp-indigo)] border border-[var(--erp-indigo)] rounded-xl px-4 py-2 hover:bg-[var(--erp-indigo)] hover:text-white transition-colors cursor-pointer'>
                    <ArrowLeft size={18} />
                    Back to list
                </button>
                <button type='button' onClick={() => window.print()} className='inline-flex items-center gap-2 text-sm text-white bg-[var(--erp-indigo)] rounded-xl px-4 py-2 hover:bg-[var(--erp-indigo-strong)] cursor-pointer'>
                    <Printer size={16} />
                    Print
                </button>
            </div>

            <div id='goods-received-pass-print' className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 sm:p-6 print:shadow-none print:rounded-none print:p-0'>
                <div className='rounded-xl border border-[#515DEF33] bg-[#EEF2FF] p-4 sm:p-6 print:border print:border-[var(--erp-ink)]'>
                    <div className='text-center space-y-1 mb-6'>
                        <p className='text-xl font-bold tracking-wide text-[var(--erp-ink)] uppercase'>Queen Mira International School</p>
                        <p className='text-sm text-[var(--erp-slate)]'>Melakkal Main Road, Kochadai, Madurai - 625016</p>
                        <p className='text-base font-semibold text-[var(--erp-ink)] pt-1'>Goods Received Note</p>
                    </div>

                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6'>
                        <div className='rounded-lg border border-[var(--erp-line-strong)] p-3'>
                            <p className='text-xs font-medium text-slate-600'>G.R. No.</p>
                            <p className='text-lg font-bold text-[var(--erp-ink)] mt-1'>{record.grNo}</p>
                        </div>
                        <div className='rounded-lg border border-[var(--erp-line-strong)] p-3'>
                            <p className='text-xs font-medium text-slate-600'>Payment Type</p>
                            <p className='text-sm font-semibold text-[var(--erp-ink)] mt-1'>{record.paymentType}</p>
                        </div>
                        <div className='rounded-lg border border-[var(--erp-line-strong)] p-3'>
                            <p className='text-xs font-medium text-slate-600'>Date</p>
                            <p className='text-sm font-semibold text-[var(--erp-ink)] mt-1'>{record.date}</p>
                        </div>
                        <div className='rounded-lg border border-[var(--erp-line-strong)] p-3'>
                            <p className='text-xs font-medium text-slate-600'>Time In</p>
                            <p className='text-sm font-semibold text-[var(--erp-ink)] mt-1'>{formatDisplayTime(record.time, record.timePeriod)}</p>
                        </div>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 pb-4 border-b border-[var(--erp-line)]'>
                        <div>
                            <p className='text-xs font-medium text-slate-600'>Supplier Name</p>
                            <p className='text-sm font-semibold text-[var(--erp-ink)] mt-1'>{record.supplierName}</p>
                        </div>
                        <div>
                            <p className='text-xs font-medium text-slate-600'>Bill No.</p>
                            <p className='text-sm font-semibold text-[var(--erp-ink)] mt-1'>{record.billNo}</p>
                        </div>
                        <div>
                            <p className='text-xs font-medium text-slate-600'>Bill Date</p>
                            <p className='text-sm font-semibold text-[var(--erp-ink)] mt-1'>{record.billDate}</p>
                        </div>
                    </div>

                    <div className='overflow-x-auto rounded-xl border border-[var(--erp-line-strong)] mb-6'>
                        <table className='w-full min-w-[700px] text-sm tabular-nums'>
                            <thead className='bg-[var(--erp-canvas)] text-xs uppercase text-[var(--erp-ink)]'>
                                <tr>
                                    <th className='px-3 py-3 w-16 text-left'>S.No.</th>
                                    <th className='px-3 py-3 text-left'>Name of the Description</th>
                                    <th className='px-3 py-3 w-20 text-left'>Qty.</th>
                                    <th className='px-3 py-3 text-left'>Remarks</th>
                                    <th className='px-3 py-3 w-24 text-left'>L.P.No.</th>
                                </tr>
                            </thead>
                            <tbody>
                                {record.materials.map((item, index) => (
                                    <tr key={item.id} className='border-t border-[var(--erp-line)]'>
                                        <td className='px-3 py-3'>{index + 1}</td>
                                        <td className='px-3 py-3'>{item.description}</td>
                                        <td className='px-3 py-3'>{item.quantity}</td>
                                        <td className='px-3 py-3'>{item.remarks || '—'}</td>
                                        <td className='px-3 py-3'>{item.lpNo || '—'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className='rounded-xl border border-[var(--erp-line-strong)] p-4 mb-6'>
                        <p className='text-xs font-medium text-slate-600'>Total No. of Items</p>
                        <p className='text-sm font-semibold text-[var(--erp-ink)] mt-1'>{totalItems}</p>
                    </div>

                    <SignatorySection signatories={record.signatories} readOnly />

                    <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-4 border-t border-[var(--erp-line)] print:hidden'>
                        <div>
                            <p className='text-xs font-medium text-slate-600'>Status</p>
                            <span className={`inline-flex mt-1 px-2 py-1 rounded-lg text-xs font-semibold ${statusBadgeColor[record.status] ?? statusBadgeColor.Pending}`}>{record.status}</span>
                        </div>
                        <div>
                            <p className='text-xs font-medium text-slate-600'>Created By</p>
                            <p className='text-sm text-[var(--erp-ink)] mt-1'>{record.createdBy}</p>
                        </div>
                        <div>
                            <p className='text-xs font-medium text-slate-600'>Created At</p>
                            <p className='text-sm text-[var(--erp-ink)] mt-1'>{record.createdAt}</p>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                @media print {
                    body * { visibility: hidden; }
                    #goods-received-pass-print, #goods-received-pass-print * { visibility: visible; }
                    #goods-received-pass-print { position: absolute; left: 0; top: 0; width: 100%; }
                }
            `}</style>
        </section>
    )
}

export default ViewGoodsReceivedPass
