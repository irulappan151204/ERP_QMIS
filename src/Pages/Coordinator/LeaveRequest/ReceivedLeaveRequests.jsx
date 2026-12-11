import React, { useMemo, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { toast } from 'react-toastify'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { Calendar, ChevronLeft, ChevronRight, Download, EllipsisIcon } from 'lucide-react'
import Dropdown from '../../../Common/CommonComponents/Dropdown'
import ExportModal from '../../../Common/CommonComponents/ExportModal'
import { CLASSES, LEAVE_STATUSES, RECEIVED_LEAVE_REQUESTS, SECTIONS, statusBadgeColor } from './leaveRequestData'

const ReceivedLeaveRequests = () => {
    const [fromDate, setFromDate] = useState(null)
    const [exportModal, setExportModal] = useState(false)
    const [requests, setRequests] = useState(RECEIVED_LEAVE_REQUESTS)
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedClass, setSelectedClass] = useState('')
    const [selectedSection, setSelectedSection] = useState('')
    const [selectedStatus, setSelectedStatus] = useState('')

    const handleDecision = (requestId, nextStatus) => {
        setRequests((prev) =>
            prev.map((req) => (req.id === requestId ? { ...req, status: nextStatus } : req))
        )
        toast.success(`Leave request ${nextStatus.toLowerCase()} successfully`)
    }

    const filteredRequests = useMemo(() => {
        const q = searchQuery.trim().toLowerCase()
        return requests.filter((req) => {
            if (q && !req.leaveRequestId.toLowerCase().includes(q) && !req.studentName.toLowerCase().includes(q)) return false
            if (selectedClass && !req.classSection.startsWith(selectedClass)) return false
            if (selectedSection && !req.classSection.endsWith(selectedSection)) return false
            if (selectedStatus && req.status !== selectedStatus) return false
            return true
        })
    }, [requests, searchQuery, selectedClass, selectedSection, selectedStatus])

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4'>
                    <div className='flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-slate-600'>Search</label>
                        <input type='text' value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder='Leave ID, student name...' className='text-sm text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full' />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-slate-600'>Class</label>
                        <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)} className='text-sm text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'>
                            <option value=''>All</option>
                            {CLASSES.map((cls) => (
                                <option key={cls} value={cls}>{cls}</option>
                            ))}
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-slate-600'>Section</label>
                        <select value={selectedSection} onChange={(e) => setSelectedSection(e.target.value)} className='text-sm text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'>
                            <option value=''>All</option>
                            {SECTIONS.map((section) => (
                                <option key={section} value={section}>{section}</option>
                            ))}
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-slate-600'>Status</label>
                        <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} className='text-sm text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'>
                            <option value=''>All</option>
                            {LEAVE_STATUSES.map((status) => (
                                <option key={status} value={status}>{status}</option>
                            ))}
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-slate-600'>From</label>
                        <div className='relative'>
                            <DatePicker selected={fromDate} onChange={setFromDate} isClearable showMonthYearDropdown scrollableMonthYearDropdown className='w-full text-sm text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-3 py-2 pr-10 focus:outline-none' />
                            <Calendar size={16} className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none' />
                        </div>
                    </div>
                </div>
            </div>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 mt-8'>
                <div className='flex justify-between items-center mb-4'>
                    <h2 className='text-xl font-medium text-[var(--erp-ink)]'>Received Leave Requests</h2>
                    <button type='button' onClick={() => setExportModal(true)} className='bg-[var(--erp-indigo)] text-white text-sm px-4 py-2 rounded-xl hover:bg-[var(--erp-indigo-strong)] transition-colors duration-200 cursor-pointer flex items-center gap-x-2'>
                        <Download size={16} />
                        Export
                    </button>
                </div>
                <div className='relative overflow-x-auto'>
                    <table className='w-full text-sm text-left tabular-nums'>
                        <thead className='text-xs bg-[var(--erp-canvas)] whitespace-nowrap rounded-lg'>
                            <tr>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-s-lg'>Leave Request ID</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Student Name</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Admission Number</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Class & Section</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Leave Type</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>From Date</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>To Date</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Total Days</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Applied Date</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Status</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-e-lg'>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredRequests.map((request) => (
                                <tr key={request.id} className='border-b text-[var(--erp-slate)] border-[var(--erp-line)] hover:bg-slate-50'>
                                    <td className='px-2 py-4 font-medium text-[var(--erp-ink)] rounded-s-lg'>{request.leaveRequestId}</td>
                                    <td className='px-2 py-4'>{request.studentName}</td>
                                    <td className='px-2 py-4'>{request.admissionNumber}</td>
                                    <td className='px-2 py-4'>{request.classSection}</td>
                                    <td className='px-2 py-4'>{request.leaveType}</td>
                                    <td className='px-2 py-4'>{request.fromDate}</td>
                                    <td className='px-2 py-4'>{request.toDate}</td>
                                    <td className='px-2 py-4'>{request.totalDays}</td>
                                    <td className='px-2 py-4'>{request.appliedDate}</td>
                                    <td className='px-2 py-4'>
                                        <span className={`px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${statusBadgeColor[request.status]}`}>{request.status}</span>
                                    </td>
                                    <td className='px-2 py-4 text-center rounded-e-lg'>
                                        <Dropdown buttonContent={<EllipsisIcon size={16} className='text-[var(--erp-ink)]' />}>
                                            <NavLink to={`/coordinator/leave-request/received/view/${request.id}`} className='block w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer'>View</NavLink>
                                            {request.status === 'Pending' && (
                                                <>
                                                    <button type='button' onClick={() => handleDecision(request.id, 'Approved')} className='w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer'>Approve</button>
                                                    <button type='button' onClick={() => handleDecision(request.id, 'Rejected')} className='w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer'>Reject</button>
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
                <p className='text-sm font-medium text-[var(--erp-indigo)]'>Showing {filteredRequests.length ? 1 : 0} to {filteredRequests.length} of {filteredRequests.length} entries</p>
                <div className='flex gap-x-2'>
                    <button type='button' className='size-8 flex justify-center items-center p-2 bg-white text-[var(--erp-indigo)] border border-[#E2E8F0] hover:bg-[var(--erp-indigo)] hover:text-white rounded-full cursor-pointer'><ChevronLeft size={16} /></button>
                    <button type='button' className='size-8 flex justify-center items-center p-2 bg-[var(--erp-indigo)] text-white border border-[var(--erp-indigo)] rounded-full cursor-pointer'>1</button>
                    <button type='button' className='size-8 flex justify-center items-center p-2 bg-white text-[var(--erp-indigo)] border border-[#E2E8F0] hover:bg-[var(--erp-indigo)] hover:text-white rounded-full cursor-pointer'><ChevronRight size={16} /></button>
                </div>
            </div>

            <ExportModal exportModal={exportModal} setExportModal={setExportModal} />
        </section>
    )
}

export default ReceivedLeaveRequests
