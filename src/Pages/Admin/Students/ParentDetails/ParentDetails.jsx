import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, Calendar, Download, EllipsisIcon } from 'lucide-react'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import mo_user from "../../../../assets/images/no-profile.png"
import ExportModal from '../../../../Common/CommonComponents/ExportModal';
import Dropdown from '../../../../Common/CommonComponents/Dropdown'
import ViewRecordModal from '../../../../Common/CommonComponents/ViewRecordModal';

const ParentDetails = () => {

    const [fromDate, setFromDate] = useState(new Date());
    const [toDate, setToDate] = useState(new Date());
    const [exportModal, setExportModal] = useState(false);
    const [selectedParent, setSelectedParent] = useState(null);

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 items-center gap-4'>
                <button className='bg-[var(--erp-indigo)] text-white uppercase text-sm px-6 py-2 border border-[var(--erp-indigo)] rounded-lg hover:opacity-90 w-full sm:w-fit md:w-fit transition-colors duration-200 cursor-pointer'>Clear Filters</button>
                <div className='flex flex-col gap-y-2'>
                    <label htmlFor="search" className='text-sm font-medium text-slate-600'>Search</label>
                    <input type="text" className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full' />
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

                    <div className='relative w-full'>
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

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 mt-8'>
                <div className='flex justify-between items-center sm:flex-row flex-col gap-y-2 mb-4'>
                    <h2 className='text-xl font-medium text-[var(--erp-ink)]'>Parents List</h2>
                    <button onClick={() => setExportModal(true)} className='bg-[var(--erp-indigo)] text-white text-sm px-4 py-2 rounded-xl hover:bg-[var(--erp-indigo-strong)] transition-colors duration-200 cursor-pointer flex items-center gap-x-2'>
                        <Download size={16} />
                        Export
                    </button>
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
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase text-center rounded-s-lg">Parent Profile</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Parent Name</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Student Name</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Admission Number</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase text-center rounded-e-lg">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr className="border-b text-[var(--erp-slate)] border-[var(--erp-line)] hover:bg-slate-50 rounded-lg">
                                <td className="px-2 py-4 object-cover flex justify-center rounded-s-lg">
                                    <img src={mo_user} alt="no-profile-image" className='w-9 h-9' />
                                </td>
                                <td className="px-2 py-4">Saravanan</td>
                                <td className="px-2 py-4">Sandy</td>
                                <td className="px-2 py-4">ADM-NO1845</td>
                                <td className="px-2 py-4 text-center rounded-e-lg">
                                    <Dropdown
                                        buttonContent={<EllipsisIcon size={16} className='text-[var(--erp-ink)]' />}
                                    >
                                        <button
                                            onClick={() => setSelectedParent({
                                                parentName: 'Saravanan',
                                                studentName: 'Sandy Selva',
                                                admissionNumber: 'ADM-NO1845',
                                                relationship: 'Father',
                                                contactNumber: '+91 99440 76993',
                                                email: 'saravanan.sandy@gmail.com',
                                                occupation: 'Senior Engineer',
                                                residentialAddress: 'No. 42 Gandhi Road, Anna Nagar West, Madurai',
                                                emergencyContact: 'Mrs. Lakshmi Saravanan (+91 98421 55678)',
                                            })}
                                            className="w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer"
                                        >
                                            View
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
            <ViewRecordModal
                isOpen={!!selectedParent}
                onClose={() => setSelectedParent(null)}
                title="Parent & Guardian Details"
                data={selectedParent}
            />

        </section>
    )
}

export default ParentDetails