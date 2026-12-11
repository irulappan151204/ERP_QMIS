import React, { useEffect, useMemo, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Download, EllipsisIcon, Plus } from 'lucide-react'
import Dropdown from '../../../Common/CommonComponents/Dropdown'
import ExportModal from '../../../Common/CommonComponents/ExportModal'
import EditRequestModal from '../../../Common/CommonComponents/EditRequestModal'
import DeleteRequestModal from '../../../Common/CommonComponents/DeleteRequestModal'
import { useAuth } from '../../../context/AuthContext'
import { canRoleDelete } from '../../../Common/RBAC/actionPermissions'
import {
    ADD_ROUTE,
    ROUTE_BASE,
    STATUS_OPTIONS,
    getReEnrollments,
    statusBadgeColor,
} from './studentReEnrollmentData'

const StudentReEnrollmentList = () => {
    const { role } = useAuth()
    const canDelete = canRoleDelete(role)
    const location = useLocation()
    const [records, setRecords] = useState(() => getReEnrollments())
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('')
    const [exportModal, setExportModal] = useState(false)
    const [editRequestModal, setEditRequestModal] = useState(false)
    const [deleteRequestModal, setDeleteRequestModal] = useState(false)

    useEffect(() => {
        setRecords(getReEnrollments())
    }, [location.key])

    const filteredRecords = useMemo(() => {
        const query = search.trim().toLowerCase()
        return records.filter((record) => {
            if (statusFilter && record.status !== statusFilter) return false
            if (!query) return true
            const haystack = `${record.id} ${record.admissionNumber} ${record.studentName} ${record.tcNumber}`.toLowerCase()
            return haystack.includes(query)
        })
    }, [records, search, statusFilter])

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                    <div className='flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-slate-600'>Search</label>
                        <input
                            type='text'
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder='Admission no, student name, TC number...'
                            className='text-sm text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'
                        />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-slate-600'>Status</label>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className='text-sm text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'
                        >
                            <option value=''>All</option>
                            {STATUS_OPTIONS.map((status) => (
                                <option key={status} value={status}>{status}</option>
                            ))}
                        </select>
                    </div>
                    <div className='flex items-end'>
                        <button
                            type='button'
                            onClick={() => { setSearch(''); setStatusFilter('') }}
                            className='bg-[var(--erp-indigo)] text-white uppercase text-sm px-6 py-2 border border-[var(--erp-indigo)] rounded-lg hover:opacity-90 transition-colors duration-200 cursor-pointer'
                        >
                            Clear Filters
                        </button>
                    </div>
                </div>
            </div>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 mt-8'>
                <div className='flex justify-between items-center sm:flex-row flex-col gap-y-2 mb-4'>
                    <div>
                        <h2 className='text-xl font-medium text-[var(--erp-ink)]'>Student Re-Enrollment List</h2>
                        <p className='text-sm text-[var(--erp-slate)] mt-1'>
                            Record TC return and reactivate students continuing in the same school.
                        </p>
                    </div>
                    <div className='flex gap-x-2'>
                        <NavLink
                            to={ADD_ROUTE}
                            className='bg-[var(--erp-indigo)] text-white text-sm px-4 py-2 rounded-xl hover:bg-[var(--erp-indigo-strong)] transition-colors duration-200 cursor-pointer flex items-center gap-x-2'
                        >
                            <Plus size={16} />
                            New Re-Enrollment
                        </NavLink>
                        <button
                            type='button'
                            onClick={() => setExportModal(true)}
                            className='bg-[var(--erp-indigo)] text-white text-sm px-4 py-2 rounded-xl hover:bg-[var(--erp-indigo-strong)] transition-colors duration-200 cursor-pointer flex items-center gap-x-2'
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
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-s-lg'>Re-Enrollment ID</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Admission Number</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Student Name</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Previous Class</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>New Class</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>TC Number</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>TC Returned</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Admission Status</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Status</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-e-lg'>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredRecords.length === 0 ? (
                                <tr>
                                    <td colSpan={10} className='px-2 py-8 text-center text-[var(--erp-slate)]'>No re-enrollment records found.</td>
                                </tr>
                            ) : (
                                filteredRecords.map((record) => (
                                    <tr key={record.id} className='border-b text-[var(--erp-slate)] border-[var(--erp-line)] hover:bg-slate-50'>
                                        <td className='px-2 py-4 rounded-s-lg'>{record.id}</td>
                                        <td className='px-2 py-4'>{record.admissionNumber}</td>
                                        <td className='px-2 py-4 font-medium text-[var(--erp-ink)]'>{record.studentName}</td>
                                        <td className='px-2 py-4'>{record.previousClass} - {record.previousSection}</td>
                                        <td className='px-2 py-4'>{record.newClass} - {record.section}</td>
                                        <td className='px-2 py-4'>{record.tcNumber}</td>
                                        <td className='px-2 py-4'>{record.tcReturnedDate}</td>
                                        <td className='px-2 py-4'>
                                            <span className={`text-sm font-medium ${record.admissionStatus === 'Active' ? 'text-[#047857]' : 'text-[var(--erp-slate)]'}`}>
                                                {record.admissionStatus}
                                            </span>
                                        </td>
                                        <td className='px-2 py-4'>
                                            <span className={`text-sm font-medium border rounded-md px-2 py-1 ${statusBadgeColor[record.status]}`}>
                                                {record.status}
                                            </span>
                                        </td>
                                        <td className='px-2 py-4 rounded-e-lg'>
                                            <Dropdown buttonContent={<EllipsisIcon size={16} className='text-[var(--erp-ink)]' />}>
                                                <NavLink to={`${ROUTE_BASE}/view/${record.id}`} className='block w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer'>View</NavLink>
                                                <NavLink to={`${ROUTE_BASE}/edit/${record.id}`} className='block w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer'>Edit</NavLink>
                                                {canDelete && (
                                                    <button type='button' onClick={() => setDeleteRequestModal(true)} className='w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer'>Delete</button>
                                                )}
                                            </Dropdown>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className='flex justify-between items-center px-4 mt-4'>
                <p className='text-sm font-medium text-[var(--erp-indigo)]'>Showing {filteredRecords.length} entries</p>
                <div className='flex gap-x-2'>
                    <button type='button' className='size-8 flex justify-center items-center p-2 bg-white text-[var(--erp-indigo)] border border-[#E2E8F0] hover:bg-[var(--erp-indigo)] hover:text-white rounded-full cursor-pointer'><ChevronLeft size={16} /></button>
                    <button type='button' className='size-8 flex justify-center items-center p-2 bg-[var(--erp-indigo)] text-white border border-[var(--erp-indigo)] rounded-full cursor-pointer'>1</button>
                    <button type='button' className='size-8 flex justify-center items-center p-2 bg-white text-[var(--erp-indigo)] border border-[#E2E8F0] hover:bg-[var(--erp-indigo)] hover:text-white rounded-full cursor-pointer'><ChevronRight size={16} /></button>
                </div>
            </div>

            <ExportModal exportModal={exportModal} setExportModal={setExportModal} />
            <EditRequestModal editRequestModal={editRequestModal} setEditRequestModal={setEditRequestModal} />
            {canDelete && <DeleteRequestModal deleteRequestModal={deleteRequestModal} setDeleteRequestModal={setDeleteRequestModal} />}
        </section>
    )
}

export default StudentReEnrollmentList
