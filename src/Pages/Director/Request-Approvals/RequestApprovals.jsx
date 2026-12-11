import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import DatePicker from "react-datepicker"
import "react-datepicker/dist/react-datepicker.css"
import { Calendar, ChevronLeft, ChevronRight, EllipsisIcon, IndianRupee } from "lucide-react"
import Dropdown from '../../../Common/CommonComponents/Dropdown'
import { toast } from 'react-toastify'
import { getPurchaseRequests, updatePurchaseRequestDecision, requiresMdApproval, statusBadgeColor } from './requestApprovalData'

const RequestApprovals = () => {
    const [fromDate, setFromDate] = useState(new Date())
    const [toDate, setToDate] = useState(new Date())
    const [requests, setRequests] = useState(getPurchaseRequests)

    const handleDecision = (requestId, decision) => {
        const remarks = decision === 'Approved' ? 'Approved by Director / MD' : 'Declined by Director / MD'
        const updated = updatePurchaseRequestDecision(requestId, decision, 'Director', remarks)
        if (updated) {
            setRequests([...getPurchaseRequests()])
            if (decision === 'Approved') {
                toast.success(`Purchase request ${requestId} sanctioned successfully.`)
            } else {
                toast.info(`Purchase request ${requestId} rejected.`)
            }
        }
    }

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <div className='flex justify-between md:items-center sm:items-stretch md:flex-row sm:flex-col flex-col gap-y-4'>
                    <button className='bg-[var(--erp-indigo)] text-white uppercase text-sm px-6 py-2 border border-[var(--erp-indigo)] rounded-lg hover:opacity-90 transition-colors duration-200 cursor-pointer'>
                        Clear Filters
                    </button>
                    <select className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full md:max-w-xs sm:max-w-full'>
                        <option value="">From Beginning</option>
                    </select>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:mt-8 mt-2'>
                    <div className='flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-slate-600'>Search</label>
                        <input type="text" placeholder="Request ID, purpose..." className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full' />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-slate-600'>Status</label>
                        <select className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'>
                            <option value="">All</option>
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                            <option value="rejected">Rejected</option>
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-slate-600'>From</label>
                        <div className='relative w-full'>
                            <DatePicker
                                selected={fromDate}
                                onChange={(date) => setFromDate(date)}
                                isClearable={true}
                                showMonthYearDropdown={true}
                                scrollableMonthYearDropdown={true}
                                className='w-full text-sm text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-3 py-2 pr-10 focus:outline-none'
                            />
                            <Calendar size={16} className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none' />
                        </div>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-slate-600'>To</label>
                        <div className='relative'>
                            <DatePicker
                                selected={toDate}
                                onChange={(date) => setToDate(date)}
                                isClearable={true}
                                showMonthYearDropdown={true}
                                scrollableMonthYearDropdown={true}
                                className='w-full text-sm text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-3 py-2 pr-10 focus:outline-none'
                            />
                            <Calendar size={16} className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none' />
                        </div>
                    </div>
                </div>
            </div>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 mt-8'>
                <div className='flex justify-between items-center sm:flex-row flex-col gap-y-2 mb-4'>
                    <h2 className='text-xl font-medium text-[var(--erp-ink)]'>Request Approvals List</h2>
                </div>
                <div className='flex gap-x-2 items-center my-2'>
                    <select className='px-2 py-1.5 bg-white text-[var(--erp-indigo)] border border-[var(--erp-indigo)] rounded-xl'>
                        <option value="10">10</option>
                        <option value="20">20</option>
                        <option value="30">30</option>
                    </select>
                    <span className='text-sm font-normal text-[var(--erp-indigo)]'>Entries Per Page</span>
                </div>
                <div className="relative overflow-x-auto">
                    <table className="w-full text-sm text-left rtl:text-right tabular-nums">
                        <thead className="text-xs bg-[var(--erp-canvas)] whitespace-nowrap rounded-lg">
                            <tr>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-s-lg">Request ID</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Request Date</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Purpose</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Requested Amount</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Requested By</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Status</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">MD Approval Status</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-e-lg">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {requests.map((request) => (
                                <tr
                                    key={request.requestId}
                                    className="border-b text-[var(--erp-slate)] border-[var(--erp-line)] hover:bg-slate-50"
                                >
                                    <td className="px-2 py-4 font-medium text-[var(--erp-ink)] rounded-s-lg">{request.requestId}</td>
                                    <td className="px-2 py-4">{request.requestDate}</td>
                                    <td className="px-2 py-4 max-w-[180px] truncate" title={request.purpose}>{request.purpose}</td>
                                    <td className="px-2 py-4">
                                        <span className='inline-flex items-center gap-1 font-medium text-[var(--erp-ink)]'>
                                            <IndianRupee size={14} />
                                            {request.requestedAmount.toLocaleString('en-IN')}
                                        </span>
                                        {request.exceedsBudget && (
                                            <span className='block text-xs text-[#FF9800] mt-0.5'>Over budget</span>
                                        )}
                                    </td>
                                    <td className="px-2 py-4">{request.requestedBy}</td>
                                    <td className="px-2 py-4">
                                        {!requiresMdApproval(request.requestedAmount) ? (
                                            <span className={`px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${statusBadgeColor[request.status]}`}>
                                                {request.status}
                                            </span>
                                        ) : (
                                            <span className='text-slate-600'>—</span>
                                        )}
                                    </td>
                                    <td className="px-2 py-4">
                                        {requiresMdApproval(request.requestedAmount) ? (
                                            <span className={`px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${statusBadgeColor[request.status]}`}>
                                                {request.status}
                                            </span>
                                        ) : (
                                            <span className='text-slate-600'>—</span>
                                        )}
                                    </td>
                                    <td className="px-2 py-4 text-center rounded-e-lg">
                                        <Dropdown buttonContent={<EllipsisIcon size={16} className='text-[var(--erp-ink)]' />}>
                                            <NavLink
                                                to={`/director/request-approvals/view-request?id=${request.requestId}`}
                                                state={{ requestId: request.requestId }}
                                                className="w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer block"
                                            >
                                                View Details
                                            </NavLink>
                                            {request.status === 'Pending' && (
                                                <>
                                                    <button type='button' onClick={() => handleDecision(request.requestId, 'Approved')} className="w-full text-left p-2 hover:bg-[#047857] hover:text-white rounded cursor-pointer">
                                                        Approve
                                                    </button>
                                                    <button type='button' onClick={() => handleDecision(request.requestId, 'Rejected')} className="w-full text-left p-2 hover:bg-[#DC2626] hover:text-white rounded cursor-pointer">
                                                        Reject
                                                    </button>
                                                </>
                                            )}
                                        </Dropdown>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className='flex justify-between items-center px-4 mt-4'>
                <p className='text-sm font-medium text-[var(--erp-indigo)]'>Showing 1 to {requests.length} of {requests.length} entries</p>
                <div className="flex justify-center gap-x-2 flex-wrap">
                    <button className="size-8 flex justify-center items-center p-2 bg-white text-[var(--erp-indigo)] border border-[#E2E8F0] hover:bg-[var(--erp-indigo)] hover:text-white rounded-full cursor-pointer">
                        <ChevronLeft size={16} />
                    </button>
                    <button className="size-8 flex justify-center items-center p-2 bg-[#EEF2FF] text-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white border border-[#E2E8F0] rounded-full cursor-pointer">
                        1
                    </button>
                    <button className="size-8 flex justify-center items-center p-2 bg-white text-[var(--erp-indigo)] border border-[#E2E8F0] hover:bg-[var(--erp-indigo)] hover:text-white rounded-full cursor-pointer">
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>
        </section>
    )
}

export default RequestApprovals
