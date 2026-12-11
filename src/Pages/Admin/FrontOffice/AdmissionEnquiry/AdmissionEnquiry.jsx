import React, { useMemo, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { Calendar, EllipsisIcon, ChevronLeft, ChevronRight, Plus, Download } from 'lucide-react'
import Dropdown from '../../../../Common/CommonComponents/Dropdown'
import ExportModal from './Components/ExportModal'
import {
    STATUS_OPTIONS,
    deleteAdmissionEnquiry,
    filterAdmissionEnquiries,
    getAddAdmissionPath,
    getAllAdmissionEnquiries,
    getEnquiryProfileImage,
    getEnquiryRouteBase,
    isAdminFrontOfficePath,
    statusBadgeColor,
    updateAdmissionEnquiryStatus,
} from './admissionEnquiryData'

const AdmissionEnquiry = () => {
    const navigate = useNavigate()
    const { pathname } = useLocation()
    const routeBase = getEnquiryRouteBase(pathname)
    const isAdminView = isAdminFrontOfficePath(pathname)
    const [fromDate, setFromDate] = useState(null)
    const [toDate, setToDate] = useState(null)
    const [exportModal, setExportModal] = useState(false)
    const [search, setSearch] = useState('')
    const [status, setStatus] = useState('')
    const [entriesPerPage, setEntriesPerPage] = useState(10)
    const [records, setRecords] = useState(() => getAllAdmissionEnquiries())

    const refresh = () => setRecords(getAllAdmissionEnquiries())

    const filteredRecords = useMemo(
        () => filterAdmissionEnquiries(records, { search, status }),
        [records, search, status],
    )

    const visibleRecords = filteredRecords.slice(0, entriesPerPage)

    const clearFilters = () => {
        setSearch('')
        setStatus('')
        setFromDate(null)
        setToDate(null)
    }

    const handleDelete = (id) => {
        deleteAdmissionEnquiry(id)
        refresh()
        toast.success('Enquiry deleted.')
    }

    const handleConvertToAdmission = (record) => {
        updateAdmissionEnquiryStatus(record.id, 'Success')
        refresh()
        toast.success('Enquiry converted. Continue on the admission form.')
        navigate(getAddAdmissionPath(pathname), {
            state: { fromEnquiryId: record.id, enquiry: record },
        })
    }

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <div className='flex justify-between md:items-center sm:items-stretch md:flex-row sm:flex-col flex-col gap-y-4'>
                    <button
                        type='button'
                        onClick={clearFilters}
                        className='bg-[var(--erp-indigo)] text-white uppercase text-sm px-6 py-1.5 border border-[var(--erp-indigo)] rounded-lg hover:opacity-90 transition-colors duration-200 cursor-pointer'
                    >
                        Clear Filters
                    </button>
                    <select className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full md:max-w-xs sm:max-w-full'>
                        <option value=''>From Beginning</option>
                    </select>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:mt-8 mt-2'>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor='search' className='text-sm font-medium text-slate-600'>Search</label>
                        <input
                            id='search'
                            type='text'
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder='Name, mobile, class...'
                            className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'
                        />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor='status' className='text-sm font-medium text-slate-600'>Status</label>
                        <select
                            id='status'
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'
                        >
                            <option value=''>All</option>
                            {STATUS_OPTIONS.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-slate-600'>From</label>
                        <div className='relative w-full'>
                            <DatePicker
                                selected={fromDate}
                                onChange={(date) => setFromDate(date)}
                                isClearable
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
                                isClearable
                                className='w-full text-sm text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-3 py-2 pr-10 focus:outline-none'
                            />
                            <Calendar size={16} className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none' />
                        </div>
                    </div>
                </div>
            </div>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 mt-8'>
                <div className='flex justify-between items-center sm:flex-row flex-col gap-y-2 mb-4'>
                    <h2 className='text-xl font-medium text-[var(--erp-ink)]'>Admission Enquiry List</h2>
                    <div className='flex gap-x-2'>
                        {!isAdminView && (
                            <NavLink
                                to={`${routeBase}/add`}
                                className='bg-[var(--erp-indigo)] text-white text-sm px-4 py-2 rounded-xl hover:bg-[var(--erp-indigo-strong)] transition-colors duration-200 cursor-pointer flex items-center gap-x-2'
                            >
                                <Plus size={16} />
                                Add Admission Enquiry
                            </NavLink>
                        )}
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

                {filteredRecords.length === 0 ? (
                    <div className='py-16 text-center'>
                        <h3 className='text-lg font-semibold text-[var(--erp-ink)]'>No admission enquiries yet</h3>
                        <p className='text-sm text-[var(--erp-slate)] mt-2 max-w-md mx-auto'>
                            Create an enquiry to start tracking admission leads.
                        </p>
                    </div>
                ) : (
                    <>
                        <div className='flex gap-x-2 items-center my-2'>
                            <select
                                value={entriesPerPage}
                                onChange={(e) => setEntriesPerPage(Number(e.target.value))}
                                className='px-2 py-1.5 bg-white text-[var(--erp-indigo)] border border-[var(--erp-indigo)] rounded-xl'
                            >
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
                                        <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-s-lg'>Profile</th>
                                        <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Student Name</th>
                                        <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Mobile Number</th>
                                        <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Class</th>
                                        <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Source</th>
                                        <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Enquiry Date</th>
                                        <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Gender</th>
                                        <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Next Follow Up Date</th>
                                        <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Assigned To</th>
                                        <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Status</th>
                                        <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>City</th>
                                        <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>State</th>
                                        <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-e-lg'>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {visibleRecords.map((record) => (
                                        <tr key={record.id} className='border-b text-[var(--erp-slate)] border-[var(--erp-line)] hover:bg-slate-50 rounded-lg'>
                                            <td className='px-2 py-4 object-cover flex justify-center rounded-s-lg'>
                                                <img src={getEnquiryProfileImage(record)} alt={record.name} className='w-9 h-9 rounded-full object-cover' />
                                            </td>
                                            <td className='px-2 py-4'>{record.name}</td>
                                            <td className='px-2 py-4'>{record.mobileNumber}</td>
                                            <td className='px-2 py-4'>{record.className || '—'}</td>
                                            <td className='px-2 py-4'>{record.source || '—'}</td>
                                            <td className='px-2 py-4'>{record.enquiryDate || '—'}</td>
                                            <td className='px-2 py-4'>{record.gender || '—'}</td>
                                            <td className='px-2 py-4'>{record.nextFollowUpDate || '—'}</td>
                                            <td className='px-2 py-4'>{record.assignedTo || '—'}</td>
                                            <td className='px-2 py-4'>
                                                <span className={`px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${statusBadgeColor[record.status] || statusBadgeColor.Active}`}>
                                                    {record.status}
                                                </span>
                                            </td>
                                            <td className='px-2 py-4'>{record.city || '—'}</td>
                                            <td className='px-2 py-4'>{record.state || '—'}</td>
                                            <td className='px-2 py-4 text-center rounded-e-lg'>
                                                <Dropdown buttonContent={<EllipsisIcon size={16} className='text-[var(--erp-ink)]' />}>
                                                    <NavLink
                                                        to={`${routeBase}/view/${record.id}`}
                                                        className='block w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer'
                                                    >
                                                        View
                                                    </NavLink>
                                                    {!isAdminView && (
                                                        <>
                                                            <NavLink
                                                                to={`${routeBase}/edit/${record.id}`}
                                                                className='block w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer'
                                                            >
                                                                Edit
                                                            </NavLink>
                                                            <button
                                                                type='button'
                                                                onClick={() => handleDelete(record.id)}
                                                                className='w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer'
                                                            >
                                                                Delete
                                                            </button>
                                                            <button
                                                                type='button'
                                                                onClick={() => handleConvertToAdmission(record)}
                                                                className='w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer'
                                                            >
                                                                Convert to Admission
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

                        <div className='flex justify-between items-center px-4 mt-4'>
                            <p className='text-sm font-medium text-[var(--erp-indigo)]'>
                                Showing 1 to {visibleRecords.length} of {filteredRecords.length} entries
                            </p>
                            <div className='flex justify-center gap-x-2 flex-wrap'>
                                <button type='button' className='size-8 flex justify-center items-center p-2 bg-white text-[var(--erp-indigo)] border border-[#E2E8F0] hover:bg-[var(--erp-indigo)] hover:text-white rounded-full cursor-pointer'>
                                    <ChevronLeft size={16} />
                                </button>
                                <button type='button' className='size-8 flex justify-center items-center p-2 bg-[var(--erp-indigo)] text-white border border-[var(--erp-indigo)] rounded-full cursor-pointer'>
                                    1
                                </button>
                                <button type='button' className='size-8 flex justify-center items-center p-2 bg-white text-[var(--erp-indigo)] border border-[#E2E8F0] hover:bg-[var(--erp-indigo)] hover:text-white rounded-full cursor-pointer'>
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>

            <ExportModal exportModal={exportModal} setExportModal={setExportModal} />
        </section>
    )
}

export default AdmissionEnquiry
