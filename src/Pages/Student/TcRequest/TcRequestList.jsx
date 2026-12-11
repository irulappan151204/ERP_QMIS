import React, { useEffect, useMemo, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Download, EllipsisIcon, Plus } from 'lucide-react'
import Dropdown from '../../../Common/CommonComponents/Dropdown'
import ExportModal from '../../../Common/CommonComponents/ExportModal'
import { useActiveStudent } from '../../../context/ActiveStudentContext'
import {
    getTcRequestsByStudentId,
    statusBadgeColor,
} from '../../../Common/TcRequest/tcRequestData'

const TcRequestList = () => {
    const location = useLocation()
    const { activeStudentId, routePrefix } = useActiveStudent()
    const [requests, setRequests] = useState([])
    const [exportModal, setExportModal] = useState(false)

    useEffect(() => {
        setRequests(getTcRequestsByStudentId(activeStudentId))
    }, [activeStudentId, location.key])

    const approvedCount = useMemo(
        () => requests.filter((request) => request.status === 'Approved').length,
        [requests],
    )

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 mb-6'>
                <h1 className='text-2xl font-semibold text-[var(--erp-ink)]'>TC Request</h1>
                <p className='text-sm text-[var(--erp-slate)] mt-1'>
                    Request a Transfer Certificate from Front Office. After Super Admin approval, your TC will appear here.
                </p>
                {approvedCount > 0 ? (
                    <p className='text-sm text-[#047857] font-medium mt-2'>
                        {approvedCount} approved TC{approvedCount > 1 ? 's' : ''} available for download.
                    </p>
                ) : null}
            </div>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <div className='flex justify-between items-center sm:flex-row flex-col gap-y-3 mb-4'>
                    <h2 className='text-xl font-medium text-[var(--erp-ink)]'>My TC Requests</h2>
                    <div className='flex gap-x-2 flex-wrap'>
                        <NavLink
                            to={`${routePrefix}/tc-request/add`}
                            className='bg-[var(--erp-indigo)] text-white text-sm px-4 py-2 rounded-xl hover:bg-[var(--erp-indigo-strong)] transition-colors duration-200 flex items-center gap-x-2'
                        >
                            <Plus size={16} />
                            Request TC
                        </NavLink>
                        <button
                            type='button'
                            onClick={() => setExportModal(true)}
                            className='bg-white text-[var(--erp-indigo)] text-sm px-4 py-2 rounded-xl border border-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white transition-colors duration-200 flex items-center gap-x-2'
                        >
                            <Download size={16} />
                            Export
                        </button>
                    </div>
                </div>

                <div className='relative overflow-x-auto'>
                    <table className='w-full text-sm text-left tabular-nums'>
                        <thead className='text-xs bg-[var(--erp-canvas)] whitespace-nowrap rounded-lg'>
                            <tr>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-s-lg'>Request ID</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Transfer To</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Requested On</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Status</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>TC Number</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-e-lg'>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {requests.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className='px-2 py-8 text-center text-[var(--erp-slate)]'>
                                        No TC requests yet. Click &quot;Request TC&quot; to submit a new request to PRM.
                                    </td>
                                </tr>
                            ) : (
                                requests.map((request) => (
                                    <tr key={request.id} className='border-b text-[var(--erp-slate)] border-[var(--erp-line)] hover:bg-slate-50'>
                                        <td className='px-2 py-4 font-medium text-[var(--erp-ink)] rounded-s-lg'>{request.requestId}</td>
                                        <td className='px-2 py-4'>{request.transferTo}</td>
                                        <td className='px-2 py-4'>{request.requestedOn}</td>
                                        <td className='px-2 py-4'>
                                            <span className={`px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${statusBadgeColor[request.status]}`}>
                                                {request.status}
                                            </span>
                                        </td>
                                        <td className='px-2 py-4'>{request.tcNumber || '—'}</td>
                                        <td className='px-2 py-4 text-center rounded-e-lg'>
                                            <Dropdown buttonContent={<EllipsisIcon size={16} className='text-[var(--erp-ink)]' />}>
                                                <NavLink
                                                    to={`${routePrefix}/tc-request/view/${request.id}`}
                                                    className='block w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer'
                                                >
                                                    View
                                                </NavLink>
                                            </Dropdown>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {requests.length > 0 ? (
                <div className='flex justify-between items-center px-4 mt-4'>
                    <p className='text-sm font-medium text-[var(--erp-indigo)]'>
                        Showing 1 to {requests.length} of {requests.length} entries
                    </p>
                    <div className='flex justify-center gap-x-2 flex-wrap'>
                        <button type='button' className='size-8 flex justify-center items-center p-2 bg-[var(--erp-indigo)] text-white border border-[var(--erp-indigo)] rounded-full cursor-pointer'>1</button>
                        <button type='button' className='size-8 flex justify-center items-center p-2 bg-white text-[var(--erp-indigo)] border border-[#E2E8F0] hover:bg-[var(--erp-indigo)] hover:text-white rounded-full cursor-pointer'><ChevronRight size={16} /></button>
                    </div>
                </div>
            ) : null}

            <ExportModal exportModal={exportModal} setExportModal={setExportModal} />
        </section>
    )
}

export default TcRequestList
