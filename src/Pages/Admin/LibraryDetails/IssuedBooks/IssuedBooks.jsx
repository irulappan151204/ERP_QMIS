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
import ViewRecordModal from '../../../../Common/CommonComponents/ViewRecordModal';

const IssuedBooks = () => {

    const [fromDate, setFromDate] = useState(new Date());
    const [toDate, setToDate] = useState(new Date());
    const [exportModal, setExportModal] = useState(false);
    const [editRequestModal, setEditRequestModal] = useState(false);
    const [deleteRequestModal, setDeleteRequestModal] = useState(false);
    const [selectedIssue, setSelectedIssue] = useState(null);

    const bagdeColor = {
        "Returned": "bg-[#4CAF5033] text-[#047857]",
        "Issued": "bg-[#FF980033] text-[#FF9800]",
        "Overdue": "bg-[#FF000033] text-[#DC2626]",
    }

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <div className='flex justify-between md:items-center sm:items-stretch md:flex-row sm:flex-col flex-col gap-y-4'>
                    <button className='bg-[var(--erp-indigo)] text-white uppercase text-sm px-6 py-2 border border-[var(--erp-indigo)] rounded-lg hover:opacity-90 transition-colors duration-200 cursor-pointer'>Clear Filters</button>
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
                    <h2 className='text-xl font-medium text-[var(--erp-ink)]'>Issued Book List</h2>
                    <div className='flex gap-x-2'>
                        <NavLink to="/admin/library-details/add-issued-book" className='bg-[var(--erp-indigo)] text-white text-sm px-4 py-2 rounded-xl hover:bg-[var(--erp-indigo-strong)] transition-colors duration-200 cursor-pointer flex items-center gap-x-2'>
                            <Plus size={16} />
                            Add New Issue Book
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
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-s-lg">Book Image</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Book ID</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Admission Number</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Book Name</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Issued To</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Name</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Issued Date</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Return Date</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Late Fees</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Return Comment</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Status</th>
                                <th className="px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-e-lg">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr className="border-b text-[var(--erp-slate)] border-[var(--erp-line)] hover:bg-slate-50 rounded-lg">
                                <td className="px-2 py-4 object-cover flex justify-center rounded-s-lg">
                                    <img src={mo_user} alt="no-profile-image" className='w-9 h-9' />
                                </td>
                                <td className="px-2 py-4">BOK1001</td>
                                <td className="px-2 py-4">STU1909</td>
                                <td className="px-2 py-4">Mathematics</td>
                                <td className="px-2 py-4">Student</td>
                                <td className="px-2 py-4">Sandy</td>
                                <td className="px-2 py-4">20-05-2026</td>
                                <td className="px-2 py-4">25-05-2026</td>
                                <td className="px-2 py-4">₹ 50</td>
                                <td className="px-2 py-4">No Issues</td>
                                <td className="px-2 py-4">
                                    <span className={`px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${bagdeColor["Returned"]}`}>
                                        Success
                                    </span>
                                </td>
                                <td className="px-2 py-4 text-center rounded-e-lg">
                                    <Dropdown
                                        buttonContent={<EllipsisIcon size={16} className='text-[var(--erp-ink)]' />}
                                    >
                                        <button
                                            onClick={() => setSelectedIssue({
                                                bookId: 'BOK1001',
                                                admissionNumber: 'STU1909',
                                                bookTitle: 'Mathematics Basic',
                                                borrowerCategory: 'Student',
                                                borrowerName: 'Sandy',
                                                issueDate: '20-05-2026',
                                                returnDueDate: '25-05-2026',
                                                lateFeesAssessed: '₹ 50',
                                                returnComment: 'No Issues',
                                                circulationStatus: 'Returned in Good Condition',
                                            })}
                                            className="w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer"
                                        >
                                            View
                                        </button>
                                        <button onClick={() => setEditRequestModal(true)} className="w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer">
                                            Edit
                                        </button>
                                        <button onClick={() => setDeleteRequestModal(true)} className="w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer">
                                            Delete
                                        </button>
                                    </Dropdown>
                                </td>
                            </tr>
                            <tr className="border-b text-[var(--erp-slate)] border-[var(--erp-line)] hover:bg-slate-50 rounded-lg">
                                <td className="px-2 py-4 object-cover flex justify-center rounded-s-lg">
                                    <img src={mo_user} alt="no-profile-image" className='w-9 h-9' />
                                </td>
                                <td className="px-2 py-4">BOK1001</td>
                                <td className="px-2 py-4">STU1909</td>
                                <td className="px-2 py-4">Mathematics</td>
                                <td className="px-2 py-4">Student</td>
                                <td className="px-2 py-4">Sandy</td>
                                <td className="px-2 py-4">20-05-2026</td>
                                <td className="px-2 py-4">25-05-2026</td>
                                <td className="px-2 py-4">₹ 50</td>
                                <td className="px-2 py-4">No Issues</td>
                                <td className="px-2 py-4">
                                    <span className={`px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${bagdeColor["Issued"]}`}>
                                        Issued
                                    </span>
                                </td>
                                <td className="px-2 py-4 text-center rounded-e-lg">
                                    <Dropdown
                                        buttonContent={<EllipsisIcon size={16} className='text-[var(--erp-ink)]' />}
                                    >
                                        <button
                                            onClick={() => setSelectedIssue({
                                                bookId: 'BOK1001',
                                                admissionNumber: 'STU1909',
                                                bookTitle: 'Mathematics Basic',
                                                borrowerCategory: 'Student',
                                                borrowerName: 'Sandy',
                                                issueDate: '20-05-2026',
                                                returnDueDate: '25-05-2026',
                                                lateFeesAssessed: '₹ 50',
                                                returnComment: 'No Issues',
                                                circulationStatus: 'Returned in Good Condition',
                                            })}
                                            className="w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer"
                                        >
                                            View
                                        </button>
                                        <button onClick={() => setEditRequestModal(true)} className="w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer">
                                            Edit
                                        </button>
                                        <button onClick={() => setDeleteRequestModal(true)} className="w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer">
                                            Delete
                                        </button>
                                    </Dropdown>
                                </td>
                            </tr>
                            <tr className="border-b text-[var(--erp-slate)] border-[var(--erp-line)] hover:bg-slate-50 rounded-lg">
                                <td className="px-2 py-4 object-cover flex justify-center rounded-s-lg">
                                    <img src={mo_user} alt="no-profile-image" className='w-9 h-9' />
                                </td>
                                <td className="px-2 py-4">BOK1001</td>
                                <td className="px-2 py-4">STU1909</td>
                                <td className="px-2 py-4">Mathematics</td>
                                <td className="px-2 py-4">Student</td>
                                <td className="px-2 py-4">Sandy</td>
                                <td className="px-2 py-4">20-05-2026</td>
                                <td className="px-2 py-4">25-05-2026</td>
                                <td className="px-2 py-4">₹ 50</td>
                                <td className="px-2 py-4">No Issues</td>
                                <td className="px-2 py-4">
                                    <span className={`px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${bagdeColor["Overdue"]}`}>
                                        Overdue
                                    </span>
                                </td>
                                <td className="px-2 py-4 text-center rounded-e-lg">
                                    <Dropdown
                                        buttonContent={<EllipsisIcon size={16} className='text-[var(--erp-ink)]' />}
                                    >
                                        <button
                                            onClick={() => setSelectedIssue({
                                                bookId: 'BOK1001',
                                                admissionNumber: 'STU1909',
                                                bookTitle: 'Mathematics Basic',
                                                borrowerCategory: 'Student',
                                                borrowerName: 'Sandy',
                                                issueDate: '20-05-2026',
                                                returnDueDate: '25-05-2026',
                                                lateFeesAssessed: '₹ 50',
                                                returnComment: 'No Issues',
                                                circulationStatus: 'Returned in Good Condition',
                                            })}
                                            className="w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer"
                                        >
                                            View
                                        </button>
                                        <button onClick={() => setEditRequestModal(true)} className="w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer">
                                            Edit
                                        </button>
                                        <button onClick={() => setDeleteRequestModal(true)} className="w-full text-left p-2 hover:bg-[var(--erp-indigo)] hover:text-white rounded cursor-pointer">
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

            <ViewRecordModal
                isOpen={!!selectedIssue}
                onClose={() => setSelectedIssue(null)}
                title="Library Book Circulation Record"
                data={selectedIssue}
            />

        </section>
    )
}

export default IssuedBooks