import React, { useMemo, useState } from 'react'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { Calendar, ChevronLeft, ChevronRight, Download } from 'lucide-react'
import ExportModal from '../../../../Common/CommonComponents/ExportModal'
import AttendanceOverviewSection from '../Components/AttendanceOverviewSection'
import {
    CLASS_OPTIONS,
    filterStudentAttendance,
    SECTION_OPTIONS,
    statusBadgeColor,
    STUDENT_ATTENDANCE,
} from '../../../Admin/Attendance/Students/studentAttendanceData'

const emptyFilters = { search: '', className: '', section: '' }

const StudentsList = () => {
    const [filters, setFilters] = useState(emptyFilters)
    const [selectedDate, setSelectedDate] = useState(new Date())
    const [exportModal, setExportModal] = useState(false)

    const filteredRecords = useMemo(
        () => filterStudentAttendance(STUDENT_ATTENDANCE, filters),
        [filters],
    )

    const clearFilters = () => {
        setFilters(emptyFilters)
        setSelectedDate(new Date())
    }

    return (
        <section className='space-y-6'>
            <AttendanceOverviewSection
                records={filteredRecords}
                groupKey='className'
                groupChartTitle='Class-wise Attendance Rate'
                weeklyTrendLabel='Student Attendance'
            />

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <div className='flex justify-between md:items-center sm:items-stretch md:flex-row sm:flex-col flex-col gap-y-4 mb-4'>
                    <button
                        type='button'
                        onClick={clearFilters}
                        className='bg-[var(--erp-indigo)] text-white uppercase text-sm px-6 py-1.5 border border-[var(--erp-indigo)] rounded-lg hover:opacity-90 transition-colors duration-200 cursor-pointer'
                    >
                        Clear Filters
                    </button>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor='search' className='text-sm font-medium text-slate-600'>Search</label>
                        <input
                            id='search'
                            type='text'
                            value={filters.search}
                            onChange={(event) => setFilters((current) => ({ ...current, search: event.target.value }))}
                            placeholder='Admission no, student name...'
                            className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'
                        />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor='class-filter' className='text-sm font-medium text-slate-600'>Class</label>
                        <select
                            id='class-filter'
                            value={filters.className}
                            onChange={(event) => setFilters((current) => ({ ...current, className: event.target.value }))}
                            className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'
                        >
                            <option value=''>All Classes</option>
                            {CLASS_OPTIONS.map((className) => (
                                <option key={className} value={className}>{className}</option>
                            ))}
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor='section-filter' className='text-sm font-medium text-slate-600'>Section</label>
                        <select
                            id='section-filter'
                            value={filters.section}
                            onChange={(event) => setFilters((current) => ({ ...current, section: event.target.value }))}
                            className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'
                        >
                            <option value=''>All Sections</option>
                            {SECTION_OPTIONS.map((section) => (
                                <option key={section} value={section}>{section}</option>
                            ))}
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-slate-600'>Date</label>
                        <div className='relative'>
                            <DatePicker
                                selected={selectedDate}
                                onChange={setSelectedDate}
                                dateFormat='dd/MM/yyyy'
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
                    <h2 className='text-xl font-medium text-[var(--erp-ink)]'>Student Attendance</h2>
                    <button
                        type='button'
                        onClick={() => setExportModal(true)}
                        className='bg-[var(--erp-indigo)] text-white text-sm px-4 py-2 rounded-xl hover:bg-[var(--erp-indigo-strong)] transition-colors duration-200 cursor-pointer flex items-center gap-x-2'
                    >
                        <Download size={16} />
                        Export
                    </button>
                </div>
                <div className='relative overflow-x-auto'>
                    <table className='w-full text-sm text-left tabular-nums'>
                        <thead className='text-xs bg-[var(--erp-canvas)] whitespace-nowrap rounded-lg'>
                            <tr>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-s-lg'>Admission No</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Student Name</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Class</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Section</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>On Time</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Out Time</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-e-lg'>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredRecords.map((record) => (
                                <tr key={record.id} className='border-b text-[var(--erp-slate)] border-[var(--erp-line)] hover:bg-slate-50'>
                                    <td className='px-2 py-4 font-medium text-[var(--erp-ink)] rounded-s-lg'>{record.admissionNo}</td>
                                    <td className='px-2 py-4'>{record.studentName}</td>
                                    <td className='px-2 py-4'>{record.className}</td>
                                    <td className='px-2 py-4'>{record.section}</td>
                                    <td className='px-2 py-4'>{record.onTime}</td>
                                    <td className='px-2 py-4'>{record.outTime}</td>
                                    <td className='px-2 py-4 rounded-e-lg'>
                                        <span className={`px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${statusBadgeColor[record.status]}`}>
                                            {record.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className='flex justify-between items-center px-4 mt-4'>
                <p className='text-sm font-medium text-[var(--erp-indigo)]'>
                    Showing 1 to {filteredRecords.length} of {filteredRecords.length} entries
                </p>
                <div className='flex gap-x-2'>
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
