import React, { useState } from 'react'
import { NavLink } from 'react-router-dom';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Calendar, EllipsisIcon, ChevronLeft, ChevronRight, Plus, Download } from "lucide-react";
import mo_user from "../../../../assets/images/no-profile.png"
import Dropdown from '../../../../Common/CommonComponents/Dropdown';
import ExportModal from '../../../../Common/CommonComponents/ExportModal';
import EditRequestModal from '../../../../Common/CommonComponents/EditRequestModal';
import DeleteRequestModal from '../../../../Common/CommonComponents/DeleteRequestModal';

const TeachersList = () => {

    const [fromDate, setFromDate] = useState(new Date());
    const [toDate, setToDate] = useState(new Date());
    const [exportModal, setExportModal] = useState(false);
    const [editRequestModal, setEditRequestModal] = useState(false);
    const [deleteRequestModal, setDeleteRequestModal] = useState(false);
    const [viewRecord, setViewRecord] = useState(null);

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <div className='flex justify-between md:items-center sm:items-stretch md:flex-row sm:flex-col flex-col gap-y-4'>
                    <button className='bg-[var(--erp-indigo)] text-white uppercase text-sm px-6 py-1.5 border border-[var(--erp-indigo)] rounded-lg hover:opacity-90 transition-colors duration-200 cursor-pointer'>Clear Filters</button>
                    <select name="" id="" className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full md:max-w-xs sm:max-w-full'>
                        <option value="">From Beginning</option>
                    </select>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:mt-8 mt-2'>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="search" className='text-sm font-medium text-slate-600'>Search</label>
                        <input type="text" className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full' />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="status" className='text-sm font-medium text-slate-600'>Status</label>
                        <select name="" id="" className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'>
                            <option value="">All</option>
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

                            <Calendar
                                size={16}
                                className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none'
                            />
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

                            <Calendar
                                size={16}
                                className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none'
                            />
                        </div>
                    </div>
                </div>
            </div>


            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 mt-8'>
                <div className='flex justify-between items-center sm:flex-row flex-col gap-y-2 mb-4'>
                    <h2 className='text-xl font-medium text-[var(--erp-ink)]'>Teachers List</h2>
                    <div className='flex gap-x-2'>
                        <NavLink to="/admin/front-office/add-teacher" className='bg-[var(--erp-indigo)] text-white text-sm px-4 py-2 rounded-xl hover:bg-[var(--erp-indigo-strong)] transition-colors duration-200 cursor-pointer flex items-center gap-x-2'>
                            <Plus size={16} />
                            Add New Teacher
                        </NavLink>
                        <button onClick={() => setExportModal(true)} className='bg-[var(--erp-indigo)] text-white text-sm px-4 py-2 rounded-xl hover:bg-[var(--erp-indigo-strong)] transition-colors duration-200 cursor-pointer flex items-center gap-x-2'>
                            <Download size={16} />
                            Export
                        </button>
                    </div>
                </div>
                <div className='flex gap-x-2 items-center my-2'>
                    <select name="" id="" className='px-2 py-1.5 bg-white text-[var(--erp-indigo)] border border-[var(--erp-indigo)] rounded-xl'>
                        <option value="10">10</option>
                        <option value="20">20</option>
                        <option value="30">30</option>
                        <option value="40">40</option>
                        <option value="50">50</option>
                    </select>
                    <span className='text-sm font-normal text-[var(--erp-indigo)]'>Entries Per Page</span>
                </div>
                <div className="relative overflow-x-auto">
                    <table className="w-full text-sm text-left rtl:text-right tabular-nums">
                        <thead className="text-xs bg-[var(--erp-canvas)] whitespace-nowrap rounded-lg">
                            <tr className='rounded-lg'>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-s-lg">Profile</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Teacher Name</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Teacher's ID</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Class</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Subject</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Email ID</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Gender</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Mobile Number</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Qualification</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Experience</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">City</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">State</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-e-lg">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr className="border-b text-[var(--erp-slate)] border-[var(--erp-line)] hover:bg-slate-50 rounded-lg">
                                <td className="px-2 py-4 object-cover flex justify-center rounded-s-lg">
                                    <img src={mo_user} alt="no-profile-image" className='w-9 h-9' />
                                </td>
                                <td className="px-2 py-4">Sandy Selva</td>
                                <td className="px-2 py-4">TEA-1001</td>
                                <td className="px-2 py-4">Class-10</td>
                                <td className="px-2 py-4">English</td>
                                <td className="px-2 py-4">san@gmail.com</td>
                                <td className="px-2 py-4">Male</td>
                                <td className="px-2 py-4">9944076993</td>
                                <td className="px-2 py-4">B.SC, B.ED</td>
                                <td className="px-2 py-4">8 Years</td>
                                <td className="px-2 py-4">Trichy</td>
                                <td className="px-2 py-4">Tamil Nadu</td>
                                <td className="px-2 py-4 text-center rounded-e-lg">
                                    <Dropdown
                                        buttonContent={<EllipsisIcon size={16} className='text-[var(--erp-ink)]' />}
                                    >
                                        <button
                                            type='button'
                                            onClick={() => setViewRecord({
                                                name: 'Sandy Selva',
                                                id: 'TCH-1001',
                                                email: 'san@gmail.com',
                                                gender: 'Male',
                                                mobile: '9944076993',
                                                qualification: 'B.SC, B.ED',
                                                experience: '8 Years',
                                                city: 'Trichy',
                                                state: 'Tamil Nadu',
                                            })}
                                            className="w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer"
                                        >
                                            View
                                        </button>
                                        <button type='button' onClick={() => setEditRequestModal(true)} className="w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer">
                                            Edit
                                        </button>
                                        <button type='button' onClick={() => setDeleteRequestModal(true)} className="w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer">
                                            Delete
                                        </button>
                                    </Dropdown>

                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Pagination */}
            <div className='flex justify-between items-center px-4 mt-4'>
                <p className='text-sm font-medium text-[var(--erp-indigo)]'>Showing 1 to 10 of 20 entries</p>

                <div className="flex justify-center gap-x-2 flex-wrap">
                    <button className="size-8 flex justify-center items-center p-2 bg-white text-[var(--erp-indigo)] border border-[#E2E8F0] hover:bg-[var(--erp-indigo)] hover:text-white rounded-full cursor-pointer">
                        <ChevronLeft size={16} />
                    </button>

                    <button className="size-8 flex justify-center items-center p-2 bg-[#EEF2FF] text-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white border border-[#E2E8F0] rounded-full cursor-pointer">
                        1
                    </button>

                    <button className="size-8 flex justify-center items-center p-2 bg-[#EEF2FF] text-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white border border-[#E2E8F0] rounded-full cursor-pointer">
                        2
                    </button>

                    <button className="size-8 flex justify-center items-center p-2 bg-white text-[var(--erp-indigo)] border border-[#E2E8F0] hover:bg-[var(--erp-indigo)] hover:text-white rounded-full cursor-pointer">
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>

            <ExportModal exportModal={exportModal} setExportModal={setExportModal} />

            <EditRequestModal editRequestModal={editRequestModal} setEditRequestModal={setEditRequestModal} />
            <DeleteRequestModal deleteRequestModal={deleteRequestModal} setDeleteRequestModal={setDeleteRequestModal} />

            {/* View Teacher Details Modal */}
            {viewRecord && (
                <div role='dialog' aria-modal='true' className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto'>
                    <div className='bg-white rounded-2xl max-w-md w-full p-6 shadow-xl'>
                        <div className='flex items-center justify-between pb-3 border-b mb-4'>
                            <h3 className='text-lg font-bold text-gray-900'>{viewRecord.name} ({viewRecord.id})</h3>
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
                                    <span className='text-xs text-gray-500 block'>Mobile Number</span>
                                    <span className='font-semibold text-gray-900'>{viewRecord.mobile}</span>
                                </div>
                                <div>
                                    <span className='text-xs text-gray-500 block'>Qualification</span>
                                    <span className='font-semibold text-gray-900'>{viewRecord.qualification}</span>
                                </div>
                                <div>
                                    <span className='text-xs text-gray-500 block'>Experience</span>
                                    <span className='font-medium text-gray-700'>{viewRecord.experience}</span>
                                </div>
                                <div>
                                    <span className='text-xs text-gray-500 block'>City / State</span>
                                    <span className='font-medium text-gray-700'>{viewRecord.city}, {viewRecord.state}</span>
                                </div>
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

export default TeachersList