import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { Calendar, ChevronLeft, ChevronRight, Download, EllipsisIcon, Eye } from 'lucide-react'
import Dropdown from '../../../Common/CommonComponents/Dropdown'
import ExportModal from '../../../Common/CommonComponents/ExportModal'
import { STUDENTS_LIST, GENDERS } from './studentsListData'
import { CLASSES, SECTIONS } from '../AssignedClass/assignedClassData'

const StudentsList = () => {
    const [fromDate, setFromDate] = useState(new Date())
    const [toDate, setToDate] = useState(new Date())
    const [exportModal, setExportModal] = useState(false)

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <div className='flex justify-between md:items-center sm:items-stretch md:flex-row sm:flex-col flex-col gap-y-4'>
                    <button type='button' className='bg-[var(--erp-indigo)] text-white uppercase text-sm px-6 py-1.5 border border-[var(--erp-indigo)] rounded-lg hover:opacity-90 transition-colors duration-200 cursor-pointer'>
                        Clear Filters
                    </button>
                    <select className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full md:max-w-xs sm:max-w-full'>
                        <option value=''>From Beginning</option>
                    </select>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:mt-8 mt-2'>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor='search' className='text-sm font-medium text-slate-600'>Search</label>
                        <input type='text' id='search' placeholder='Name, admission number...' className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full' />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor='class-filter' className='text-sm font-medium text-slate-600'>Class</label>
                        <select id='class-filter' className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'>
                            <option value=''>All</option>
                            {CLASSES.map((item) => (
                                <option key={item} value={item}>Class {item}</option>
                            ))}
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor='section-filter' className='text-sm font-medium text-slate-600'>Section</label>
                        <select id='section-filter' className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'>
                            <option value=''>All</option>
                            {SECTIONS.map((item) => (
                                <option key={item} value={item}>Section {item}</option>
                            ))}
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor='gender-filter' className='text-sm font-medium text-slate-600'>Gender</label>
                        <select id='gender-filter' className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'>
                            <option value=''>All</option>
                            {GENDERS.map((gender) => (
                                <option key={gender} value={gender}>{gender}</option>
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
                                showMonthYearDropdown
                                scrollableMonthYearDropdown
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
                                showMonthYearDropdown
                                scrollableMonthYearDropdown
                                className='w-full text-sm text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-3 py-2 pr-10 focus:outline-none'
                            />
                            <Calendar size={16} className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none' />
                        </div>
                    </div>
                </div>
            </div>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 mt-8'>
                <div className='flex justify-between items-center sm:flex-row flex-col gap-y-2 mb-4'>
                    <h2 className='text-xl font-medium text-[var(--erp-ink)]'>Students List</h2>
                    <button
                        type='button'
                        onClick={() => setExportModal(true)}
                        className='bg-[var(--erp-indigo)] text-white text-sm px-4 py-2 rounded-xl hover:bg-[var(--erp-indigo-strong)] transition-colors duration-200 cursor-pointer flex items-center gap-x-2'
                    >
                        <Download size={16} />
                        Export
                    </button>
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
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase text-center rounded-s-lg'>Profile</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Admission Number</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Name</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Gender</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Email</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Mobile Number</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Date Of Birth</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Country</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>State</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>City</th>
                                <th className='px-3 py-3.5 text-[var(--erp-ink)] font-medium uppercase text-center rounded-e-lg'>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {STUDENTS_LIST.map((student) => (
                                <tr key={student.id} className='border-b text-[var(--erp-slate)] border-[var(--erp-line)] hover:bg-slate-50 rounded-lg'>
                                    <td className='px-2 py-4 flex justify-center rounded-s-lg'>
                                        <img src={student.profile} alt={student.name} className='w-9 h-9 rounded-full object-cover' />
                                    </td>
                                    <td className='px-2 py-4 font-medium text-[var(--erp-ink)]'>{student.admissionNumber}</td>
                                    <td className='px-2 py-4 font-medium text-[var(--erp-ink)]'>{student.name}</td>
                                    <td className='px-2 py-4'>{student.gender}</td>
                                    <td className='px-2 py-4'>{student.email}</td>
                                    <td className='px-2 py-4 whitespace-nowrap'>{student.mobileNumber}</td>
                                    <td className='px-2 py-4'>{student.dateOfBirth}</td>
                                    <td className='px-2 py-4'>{student.country}</td>
                                    <td className='px-2 py-4'>{student.state}</td>
                                    <td className='px-2 py-4'>{student.city}</td>
                                    <td className='px-3 py-4 text-center rounded-e-lg'>
                                        <div className='flex items-center justify-center gap-2'>
                                            <NavLink
                                                to={`/coordinator/user-management/students-list/view/${student.id}/full`}
                                                className='inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#EEF2FF] text-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white rounded-xl text-xs font-semibold shadow-2xs transition-colors whitespace-nowrap cursor-pointer'
                                                title='View Complete Student Profile & Parents Details'
                                            >
                                                <Eye size={13} /> View Full Details
                                            </NavLink>
                                            <Dropdown buttonContent={<EllipsisIcon size={16} className='text-slate-600' />}>
                                                <NavLink
                                                    to={`/coordinator/user-management/students-list/view/${student.id}`}
                                                    className='block w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer text-xs'
                                                >
                                                    Quick Summary
                                                </NavLink>
                                                <NavLink
                                                    to={`/coordinator/user-management/students-list/view/${student.id}/full`}
                                                    className='block w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer text-xs font-semibold'
                                                >
                                                    Full Details (with Parents)
                                                </NavLink>
                                            </Dropdown>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className='flex justify-between items-center px-4 mt-4'>
                <p className='text-sm font-medium text-[var(--erp-indigo)]'>
                    Showing 1 to {STUDENTS_LIST.length} of {STUDENTS_LIST.length} entries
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

            <ExportModal exportModal={exportModal} setExportModal={setExportModal} />
        </section>
    )
}

export default StudentsList
