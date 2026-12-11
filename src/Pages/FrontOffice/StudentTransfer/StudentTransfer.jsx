import React, { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { Calendar, ChevronLeft, ChevronRight, Download, EllipsisIcon, Plus } from 'lucide-react'
import Dropdown from '../../../Common/CommonComponents/Dropdown'
import ExportModal from '../../../Common/CommonComponents/ExportModal'
import EditRequestModal from '../../../Common/CommonComponents/EditRequestModal'
import DeleteRequestModal from '../../../Common/CommonComponents/DeleteRequestModal'
import { useAuth } from '../../../context/AuthContext'
import { canRoleDelete } from '../../../Common/RBAC/actionPermissions'

const StudentTransfer = () => {
    const { role } = useAuth()
    const canDelete = canRoleDelete(role)
    const location = useLocation()
    const addPath = location.pathname.startsWith('/director')
        ? '/director/student-transfer/add'
        : location.pathname.startsWith('/admin')
        ? '/admin/student/add-student-transfer'
        : '/front-office/student-transfer/add'

    const [fromDate, setFromDate] = useState(new Date())
    const [toDate, setToDate] = useState(new Date())
    const [exportModal, setExportModal] = useState(false)
    const [editRequestModal, setEditRequestModal] = useState(false)
    const [deleteRequestModal, setDeleteRequestModal] = useState(false)
    const [viewRecord, setViewRecord] = useState(null)

    const bagdeColor = {
        Completed: 'bg-[#4CAF5033] text-[#047857]',
        'In Progress': 'bg-[#FF000033] text-[#DC2626]',
    }

    const statusColor = {
        Approved: 'text-[#008000]',
        Pending: 'text-[#FF9800]',
    }

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <div className='flex justify-between md:items-center sm:items-stretch md:flex-row sm:flex-col flex-col gap-y-4'>
                    <button type='button' className='bg-[var(--erp-indigo)] text-white uppercase text-sm px-6 py-2 border border-[var(--erp-indigo)] rounded-lg hover:opacity-90 transition-colors duration-200 cursor-pointer'>Clear Filters</button>
                    <select className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full md:max-w-xs sm:max-w-full'>
                        <option value=''>From Beginning</option>
                    </select>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:mt-8 mt-2'>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor='search' className='text-sm font-medium text-slate-600'>Search</label>
                        <input type='text' className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full' />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor='status' className='text-sm font-medium text-slate-600'>Status</label>
                        <select className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'>
                            <option value=''>All</option>
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-slate-600'>From</label>
                        <div className='relative w-full'>
                            <DatePicker selected={fromDate} onChange={setFromDate} isClearable showMonthYearDropdown scrollableMonthYearDropdown className='w-full text-sm text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-3 py-2 pr-10 focus:outline-none' />
                            <Calendar size={16} className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none' />
                        </div>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-slate-600'>To</label>
                        <div className='relative'>
                            <DatePicker selected={toDate} onChange={setToDate} isClearable showMonthYearDropdown scrollableMonthYearDropdown className='w-full text-sm text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-3 py-2 pr-10 focus:outline-none' />
                            <Calendar size={16} className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none' />
                        </div>
                    </div>
                </div>
            </div>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 mt-8'>
                <div className='flex justify-between items-center sm:flex-row flex-col gap-y-2 mb-4'>
                    <h2 className='text-xl font-medium text-[var(--erp-ink)]'>Student Transfer List</h2>
                    <div className='flex gap-x-2'>
                        <NavLink to={addPath} className='bg-[var(--erp-indigo)] text-white text-sm px-4 py-2 rounded-xl hover:bg-[var(--erp-indigo-strong)] transition-colors duration-200 cursor-pointer flex items-center gap-x-2'>
                            <Plus size={16} />
                            Add New Transfer
                        </NavLink>
                        <button type='button' onClick={() => setExportModal(true)} className='bg-[var(--erp-indigo)] text-white text-sm px-4 py-2 rounded-xl hover:bg-[var(--erp-indigo-strong)] transition-colors duration-200 cursor-pointer flex items-center gap-x-2'>
                            <Download size={16} />
                            Export
                        </button>
                    </div>
                </div>
                <div className='flex gap-x-2 items-center my-2'>
                    <select className='px-2 py-1.5 bg-white text-[var(--erp-indigo)] border border-[var(--erp-indigo)] rounded-xl'>
                        <option value='10'>10</option>
                        <option value='20'>20</option>
                        <option value='30'>30</option>
                        <option value='40'>40</option>
                        <option value='50'>50</option>
                    </select>
                    <span className='text-sm font-normal text-[var(--erp-indigo)]'>Entries Per Page</span>
                </div>
                <div className='relative overflow-x-auto'>
                    <table className='w-full text-sm text-left rtl:text-right tabular-nums'>
                        <thead className='text-xs bg-[var(--erp-canvas)] whitespace-nowrap rounded-lg'>
                            <tr className='rounded-lg'>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-s-lg'>Name</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Transfer Type</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Transfer To</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Class</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Reason</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Requested On</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>MD Approval Status</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Status</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-e-lg'>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className='border-b text-[var(--erp-slate)] border-[var(--erp-line)] hover:bg-slate-50 rounded-lg'>
                                <td className='px-2 py-4 rounded-s-lg'>Sandy Selva</td>
                                <td className='px-2 py-4'>External</td>
                                <td className='px-2 py-4'>Global Academy</td>
                                <td className='px-2 py-4'>Class-12</td>
                                <td className='px-2 py-4'>Parent Job Transfer</td>
                                <td className='px-2 py-4'>02-07-2025</td>
                                <td className='px-2 py-4'><span className={statusColor.Pending}>Pending</span></td>
                                <td className='px-2 py-4'>
                                    <span className={`px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${bagdeColor['In Progress']}`}>In Progress</span>
                                </td>
                                <td className='px-2 py-4 text-center rounded-e-lg'>
                                    <Dropdown buttonContent={<EllipsisIcon size={16} className='text-[var(--erp-ink)]' />}>
                                        <button
                                            type='button'
                                            onClick={() => setViewRecord({
                                                studentName: 'Sandy Selva',
                                                transferType: 'External',
                                                institution: 'Global Academy',
                                                className: 'Class-12',
                                                reason: 'Parent Job Transfer',
                                                date: '02-07-2025',
                                                approvalStatus: 'Pending',
                                                progress: 'In Progress',
                                            })}
                                            className='w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer'
                                        >
                                            View
                                        </button>
                                        <button type='button' onClick={() => setEditRequestModal(true)} className='w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer'>Edit</button>
                                        {canDelete && (
                                            <button type='button' onClick={() => setDeleteRequestModal(true)} className='w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer'>Delete</button>
                                        )}
                                    </Dropdown>
                                </td>
                            </tr>
                            <tr className='border-b text-[var(--erp-slate)] border-[var(--erp-line)] hover:bg-slate-50 rounded-lg'>
                                <td className='px-2 py-4 rounded-s-lg'>Sandy Selva</td>
                                <td className='px-2 py-4'>External</td>
                                <td className='px-2 py-4'>Global Academy</td>
                                <td className='px-2 py-4'>Class-12</td>
                                <td className='px-2 py-4'>Parent Job Transfer</td>
                                <td className='px-2 py-4'>02-07-2025</td>
                                <td className='px-2 py-4'><span className={statusColor.Approved}>Approved</span></td>
                                <td className='px-2 py-4'>
                                    <span className={`px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${bagdeColor.Completed}`}>Completed</span>
                                </td>
                                <td className='px-2 py-4 text-center rounded-e-lg'>
                                    <Dropdown buttonContent={<EllipsisIcon size={16} className='text-[var(--erp-ink)]' />}>
                                        <button
                                            type='button'
                                            onClick={() => setViewRecord({
                                                studentName: 'Sandy Selva',
                                                transferType: 'External',
                                                institution: 'Global Academy',
                                                className: 'Class-12',
                                                reason: 'Parent Job Transfer',
                                                date: '02-07-2025',
                                                approvalStatus: 'Approved',
                                                progress: 'Completed',
                                            })}
                                            className='w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer'
                                        >
                                            View
                                        </button>
                                        <button type='button' onClick={() => setEditRequestModal(true)} className='w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer'>Edit</button>
                                        {canDelete && (
                                            <button type='button' onClick={() => setDeleteRequestModal(true)} className='w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer'>Delete</button>
                                        )}
                                    </Dropdown>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div className='flex justify-between items-center px-4 mt-4'>
                <p className='text-sm font-medium text-[var(--erp-indigo)]'>Showing 1 to 10 of 20 entries</p>
                <div className='flex justify-center gap-x-2 flex-wrap'>
                    <button type='button' className='size-8 flex justify-center items-center p-2 bg-white text-[var(--erp-indigo)] border border-[#E2E8F0] hover:bg-[var(--erp-indigo)] hover:text-white rounded-full cursor-pointer'>
                        <ChevronLeft size={16} />
                    </button>
                    <button type='button' className='size-8 flex justify-center items-center p-2 bg-[#EEF2FF] text-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white border border-[#E2E8F0] rounded-full cursor-pointer'>1</button>
                    <button type='button' className='size-8 flex justify-center items-center p-2 bg-[#EEF2FF] text-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white border border-[#E2E8F0] rounded-full cursor-pointer'>2</button>
                    <button type='button' className='size-8 flex justify-center items-center p-2 bg-white text-[var(--erp-indigo)] border border-[#E2E8F0] hover:bg-[var(--erp-indigo)] hover:text-white rounded-full cursor-pointer'>
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>

            <ExportModal exportModal={exportModal} setExportModal={setExportModal} />
            <EditRequestModal editRequestModal={editRequestModal} setEditRequestModal={setEditRequestModal} />
            {canDelete && <DeleteRequestModal deleteRequestModal={deleteRequestModal} setDeleteRequestModal={setDeleteRequestModal} />}

            {/* View Transfer Record Modal */}
            {viewRecord && (
                <div role='dialog' aria-modal='true' className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto'>
                    <div className='bg-white rounded-2xl max-w-md w-full p-6 shadow-xl'>
                        <div className='flex items-center justify-between pb-3 border-b mb-4'>
                            <h3 className='text-lg font-bold text-gray-900'>Student Transfer Details</h3>
                            <button
                                type='button'
                                onClick={() => setViewRecord(null)}
                                className='text-gray-400 hover:text-gray-600'
                            >
                                ×
                            </button>
                        </div>
                        <div className='space-y-3 text-sm'>
                            <div className='grid grid-cols-2 gap-3 p-3 bg-gray-50 rounded-xl'>
                                <div>
                                    <span className='text-xs text-gray-500 block'>Student Name</span>
                                    <span className='font-semibold text-gray-900'>{viewRecord.studentName}</span>
                                </div>
                                <div>
                                    <span className='text-xs text-gray-500 block'>Class</span>
                                    <span className='font-semibold text-gray-900'>{viewRecord.className}</span>
                                </div>
                                <div>
                                    <span className='text-xs text-gray-500 block'>Transfer Type</span>
                                    <span className='font-medium text-gray-700'>{viewRecord.transferType}</span>
                                </div>
                                <div>
                                    <span className='text-xs text-gray-500 block'>Target Institution</span>
                                    <span className='font-medium text-gray-700'>{viewRecord.institution}</span>
                                </div>
                                <div>
                                    <span className='text-xs text-gray-500 block'>Request Date</span>
                                    <span className='font-medium text-gray-700'>{viewRecord.date}</span>
                                </div>
                                <div>
                                    <span className='text-xs text-gray-500 block'>Approval Status</span>
                                    <span className='font-semibold text-emerald-600'>{viewRecord.approvalStatus}</span>
                                </div>
                            </div>
                            <div>
                                <span className='text-xs text-gray-500 font-semibold block mb-1'>Reason for Transfer</span>
                                <p className='text-gray-700 p-3 bg-gray-50 rounded-xl leading-relaxed'>
                                    {viewRecord.reason}
                                </p>
                            </div>
                        </div>
                        <div className='flex justify-end mt-4 pt-3 border-t'>
                            <button
                                type='button'
                                onClick={() => setViewRecord(null)}
                                className='px-4 py-2 text-sm text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200'
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}

export default StudentTransfer
