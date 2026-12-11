import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Download } from 'lucide-react'
import ExportModal from '../../../../Common/CommonComponents/ExportModal'
import { getResultSummaries, CLASSES, SECTIONS, SUBJECTS, EXAM_NAMES } from './resultSummaryData'

const ResultSummary = () => {
    const location = useLocation()
    const [records, setRecords] = useState(() => getResultSummaries())
    const [exportModal, setExportModal] = useState(false)

    useEffect(() => {
        setRecords(getResultSummaries())
    }, [location.pathname])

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
                        <input type='text' id='search' placeholder='Exam name, subject...' className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full' />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor='exam-filter' className='text-sm font-medium text-slate-600'>Exam Name</label>
                        <select id='exam-filter' className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'>
                            <option value=''>All</option>
                            {EXAM_NAMES.map((name) => (
                                <option key={name} value={name}>{name}</option>
                            ))}
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor='subject-filter' className='text-sm font-medium text-slate-600'>Subject</label>
                        <select id='subject-filter' className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full'>
                            <option value=''>All</option>
                            {SUBJECTS.map((subject) => (
                                <option key={subject} value={subject}>{subject}</option>
                            ))}
                        </select>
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
                </div>
            </div>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 mt-8'>
                <div className='flex justify-between items-center sm:flex-row flex-col gap-y-2 mb-4'>
                    <h2 className='text-xl font-medium text-[var(--erp-ink)]'>Results List</h2>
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
                    </select>
                    <span className='text-sm font-normal text-[var(--erp-indigo)]'>Entries Per Page</span>
                </div>
                <div className='relative overflow-x-auto'>
                    <table className='w-full text-sm text-left rtl:text-right tabular-nums'>
                        <thead className='text-xs bg-[var(--erp-canvas)] whitespace-nowrap rounded-lg'>
                            <tr className='rounded-lg'>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-s-lg'>Exam Name</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Subject</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Class & Section</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Total Students</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Appeared Students</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Passed Students</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Failed Students</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Highest Mark</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Lowest Mark</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Average Mark</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-e-lg'>Pass Percentage</th>
                            </tr>
                        </thead>
                        <tbody>
                            {records.map((record) => (
                                <tr key={record.id} className='border-b text-[var(--erp-slate)] border-[var(--erp-line)] hover:bg-slate-50 rounded-lg'>
                                    <td className='px-2 py-4 font-medium text-[var(--erp-ink)] rounded-s-lg'>{record.examName}</td>
                                    <td className='px-2 py-4'>{record.subject}</td>
                                    <td className='px-2 py-4'>{record.classSection}</td>
                                    <td className='px-2 py-4'>{record.totalStudents}</td>
                                    <td className='px-2 py-4'>{record.appearedStudents}</td>
                                    <td className='px-2 py-4 text-[#047857] font-medium'>{record.passedStudents}</td>
                                    <td className='px-2 py-4 text-[#F44336] font-medium'>{record.failedStudents}</td>
                                    <td className='px-2 py-4 font-medium text-[var(--erp-ink)]'>{record.highestMark}</td>
                                    <td className='px-2 py-4'>{record.lowestMark}</td>
                                    <td className='px-2 py-4 font-medium text-[var(--erp-ink)]'>{record.averageMark}</td>
                                    <td className='px-2 py-4 rounded-e-lg'>
                                        <span className='px-2 py-1 rounded-lg text-xs font-semibold bg-[#4CAF5033] text-[#047857]'>
                                            {record.passPercentage}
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
                    Showing 1 to {records.length} of {records.length} entries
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

export default ResultSummary
