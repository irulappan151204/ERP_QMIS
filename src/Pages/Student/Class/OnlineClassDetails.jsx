import React, { useState, useMemo } from 'react'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Calendar, ChevronLeft, ChevronRight, Video, ExternalLink } from "lucide-react";

const INITIAL_CLASSES = [
    {
        id: 'OC-101',
        className: 'Grade 10-A',
        subject: 'Mathematics',
        teacher: 'Sandy Selva',
        date: '24/02/2026',
        startTime: '04:00 PM',
        endTime: '05:30 PM',
        link: 'https://meet.google.com/abc-defg-hij',
        status: 'Completed',
    },
    {
        id: 'OC-102',
        className: 'Grade 12-A',
        subject: 'Science (Physics)',
        teacher: 'Dr. Subramanian',
        date: '24/02/2026',
        startTime: '09:00 AM',
        endTime: '10:00 AM',
        link: 'https://meet.google.com/qmis-phy-live',
        status: 'Live',
    },
    {
        id: 'OC-103',
        className: 'Grade 11-B',
        subject: 'English Literature',
        teacher: 'Ms. Jane Doe',
        date: '26/02/2026',
        startTime: '02:00 PM',
        endTime: '03:00 PM',
        link: 'https://zoom.us/j/91288966299?pwd=Abcdefg',
        status: 'Upcoming',
    },
    {
        id: 'OC-104',
        className: 'Grade 10-A',
        subject: 'Computer Applications',
        teacher: 'Mr. Vignesh P',
        date: '27/02/2026',
        startTime: '03:30 PM',
        endTime: '04:30 PM',
        link: 'https://meet.google.com/qmis-cs-lab',
        status: 'Upcoming',
    },
]

const OnlineClassDetails = () => {
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState('ALL')
    const [fromDate, setFromDate] = useState(new Date());
    const [toDate, setToDate] = useState(new Date());

    const bagdeColor = {
        "Completed": "bg-slate-100 text-slate-700 border-slate-200",
        "Live": "bg-emerald-50 text-emerald-700 border-emerald-200 animate-pulse",
        "Upcoming": "bg-amber-50 text-amber-700 border-amber-200",
    }

    const filteredClasses = useMemo(() => {
        return INITIAL_CLASSES.filter((c) => {
            if (statusFilter !== 'ALL' && c.status !== statusFilter) return false
            if (searchTerm.trim()) {
                const q = searchTerm.toLowerCase()
                return (
                    c.subject.toLowerCase().includes(q) ||
                    c.className.toLowerCase().includes(q) ||
                    c.teacher.toLowerCase().includes(q)
                )
            }
            return true
        })
    }, [searchTerm, statusFilter])

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <div className='flex justify-between md:items-center sm:items-stretch md:flex-row sm:flex-col flex-col gap-y-4'>
                    <button
                        type='button'
                        onClick={() => {
                            setSearchTerm('')
                            setStatusFilter('ALL')
                        }}
                        className='bg-[var(--erp-indigo)] text-white uppercase text-sm px-6 py-2 border border-[var(--erp-indigo)] rounded-lg hover:opacity-90 transition-colors duration-200 cursor-pointer'
                    >
                        Clear Filters
                    </button>
                    <select className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full md:max-w-xs sm:max-w-full'>
                        <option value="">Current Academic Term</option>
                    </select>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:mt-8 mt-2'>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="search" className='text-sm font-medium text-slate-600'>Search</label>
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder='Search subject, teacher...'
                            className='text-sm font-normal text-slate-800 border border-[var(--erp-line-strong)] rounded-xl px-2 py-2 w-full focus:outline-none focus:border-[var(--erp-indigo)]'
                        />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="class" className='text-sm font-medium text-slate-600'>Status</label>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className='text-sm font-normal text-slate-800 border border-[var(--erp-line-strong)] rounded-xl px-2 py-2 w-full focus:outline-none focus:border-[var(--erp-indigo)]'
                        >
                            <option value="ALL">All Statuses</option>
                            <option value="Live">Live Now</option>
                            <option value="Upcoming">Upcoming</option>
                            <option value="Completed">Completed</option>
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
                    <h2 className='text-xl font-medium text-[var(--erp-ink)]'>Online Live Sessions</h2>
                </div>
                <div className="relative overflow-x-auto">
                    <table className="w-full text-sm text-left rtl:text-right tabular-nums">
                        <thead className="text-xs bg-[var(--erp-canvas)] whitespace-nowrap rounded-lg">
                            <tr className='rounded-lg'>
                                <th className="px-3 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-s-lg">Class</th>
                                <th className="px-3 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Subject</th>
                                <th className="px-3 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Teacher</th>
                                <th className="px-3 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Schedule Date</th>
                                <th className="px-3 py-3.5 text-[var(--erp-ink)] font-medium uppercase">Timings</th>
                                <th className="px-3 py-3.5 text-[var(--erp-ink)] font-medium uppercase text-center">Classroom Link</th>
                                <th className="px-3 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-e-lg text-center">Status</th>
                            </tr>
                        </thead>

                        <tbody className='divide-y divide-slate-100'>
                            {filteredClasses.map((item) => {
                                const isLive = item.status === 'Live'
                                return (
                                    <tr key={item.id} className="text-[var(--erp-slate)] hover:bg-slate-50 transition-colors">
                                        <td className="px-3 py-4 font-bold text-slate-800 rounded-s-lg">{item.className}</td>
                                        <td className="px-3 py-4 font-semibold text-slate-900">{item.subject}</td>
                                        <td className="px-3 py-4">{item.teacher}</td>
                                        <td className="px-3 py-4">{item.date}</td>
                                        <td className="px-3 py-4 text-xs font-medium text-slate-700">{item.startTime} – {item.endTime}</td>
                                        <td className="px-3 py-4 text-center">
                                            {item.link ? (
                                                <a
                                                    href={item.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                                                        isLive
                                                            ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
                                                            : 'bg-[#EEF2FF] text-[var(--erp-indigo)] hover:bg-[#EEF2FF]'
                                                    }`}
                                                >
                                                    <Video size={14} />
                                                    {isLive ? 'Join Live Now' : 'Open Link'}
                                                </a>
                                            ) : (
                                                <span className='text-xs text-slate-500'>No link available</span>
                                            )}
                                        </td>
                                        <td className="px-3 py-4 text-center rounded-e-lg">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${bagdeColor[item.status]}`}>
                                                {item.status}
                                            </span>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    )
}

export default OnlineClassDetails