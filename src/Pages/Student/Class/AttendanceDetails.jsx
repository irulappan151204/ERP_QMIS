import React, { useMemo, useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import ReactECharts from 'echarts-for-react'
import { CalendarRange, BadgePercent, CircleCheck, Download, Calendar, XCircle, ArrowRight } from 'lucide-react'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import AttendanceCalendar from './Components/AttendanceCalendar'
import { NavLink } from 'react-router-dom'
import { useActiveStudent } from '../../../context/ActiveStudentContext'
import {
    getStudentAttendanceSummary,
    STUDENT_ATTENDANCE_UPDATED_EVENT,
} from '../../../Common/AttendanceAndLeave/attendanceLeaveData'

const DEFAULT_ATTENDANCE_STATS = {
    percentage: 75,
    totalClasses: 8,
    classesAttended: 6,
    classesMissed: 2,
    minimumRequired: 75,
}

const DEFAULT_SUBJECT_WISE = [
    { subject: 'Mathematics', total: 8, present: 7, absent: 1, percentage: 87.5 },
    { subject: 'Science', total: 7, present: 6, absent: 1, percentage: 85.71 },
    { subject: 'English', total: 6, present: 5, absent: 1, percentage: 83.33 },
    { subject: 'Social Science', total: 5, present: 3, absent: 2, percentage: 60 },
    { subject: 'Hindi', total: 6, present: 5, absent: 1, percentage: 83.33 },
]

const DEFAULT_RECENT_ATTENDANCE = [
    { status: 'P', date: '21 May 2025', subject: 'Science' },
    { status: 'P', date: '20 May 2025', subject: 'Mathematics' },
    { status: 'A', date: '19 May 2025', subject: 'English' },
    { status: 'P', date: '18 May 2025', subject: 'Science' },
    { status: 'H', date: '17 May 2025', subject: 'Holiday' },
]

const recentStatusStyles = {
    P: 'bg-[#E8F0FE] text-[var(--erp-ink)]',
    A: 'bg-[#FDF3F4] text-[#980E0F]',
    L: 'bg-[#FEF7E8] text-[#B76E00]',
    H: 'bg-[var(--erp-canvas)] text-slate-600',
}

const AttendanceDetails = () => {
    const { routePrefix, activeStudentId } = useActiveStudent()
    const [selectMonth, setSelectMonth] = useState(new Date())
    const [examFilter, setExamFilter] = useState('')
    const [syncKey, setSyncKey] = useState(0)

    useEffect(() => {
        const handleSync = () => setSyncKey((k) => k + 1)
        window.addEventListener('storage', handleSync)
        window.addEventListener(STUDENT_ATTENDANCE_UPDATED_EVENT, handleSync)
        return () => {
            window.removeEventListener('storage', handleSync)
            window.removeEventListener(STUDENT_ATTENDANCE_UPDATED_EVENT, handleSync)
        }
    }, [])

    const summary = useMemo(() => {
        void syncKey
        return getStudentAttendanceSummary(activeStudentId || 'STU-2025-1001')
    }, [activeStudentId, syncKey])

    const attendanceStats = summary?.stats || DEFAULT_ATTENDANCE_STATS
    const subjectWiseAttendance = summary?.subjectWiseAttendance || DEFAULT_SUBJECT_WISE
    const recentAttendance = summary?.recentAttendance || DEFAULT_RECENT_ATTENDANCE
    const totalWorkingDays = summary?.totalWorkingDays ?? 22
    const presentDays = summary?.presentDays ?? 18
    const absentDays = summary?.absentDays ?? 4
    const overallPercentage = summary?.percentage ?? 81.82

    const handleDownloadReport = () => {
        toast.success('Attendance report generated and download initiated')
    }

    const handleClearFilters = () => {
        setSelectMonth(new Date())
        setExamFilter('')
        toast.info('Attendance filters reset to current month')
    }

    const attendanceChartOption = useMemo(() => ({
        series: [{
            type: 'gauge',
            startAngle: 90,
            endAngle: -270,
            min: 0,
            max: 100,
            pointer: { show: false },
            axisTick: { show: false },
            splitLine: { show: false },
            axisLabel: { show: false },
            progress: {
                show: true,
                width: 18,
                roundCap: true,
                itemStyle: { color: '#FF8C00' },
            },
            axisLine: {
                lineStyle: {
                    width: 18,
                    color: [[1, 'rgba(255, 152, 0, 0.25)']],
                },
            },
            data: [{ value: attendanceStats.percentage }],
            detail: { show: false },
        }],
    }), [attendanceStats.percentage])

    return (
        <section>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 mt-2'>
                <div className='grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end'>
                    <div className='flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-slate-600'>Select Month</label>

                        <div className='relative w-full'>
                            <DatePicker
                                selected={selectMonth}
                                onChange={(date) => setSelectMonth(date)}
                                isClearable={true}
                                showMonthYearDropdown={true}
                                scrollableMonthYearDropdown={true}
                                className='w-full text-sm text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-3 py-3 pr-10 focus:outline-none'
                            />

                            <Calendar
                                size={16}
                                className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none'
                            />
                        </div>
                    </div>

                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="class" className='text-sm font-medium text-slate-600'>Exams Filter</label>
                        <select
                            id="class"
                            value={examFilter}
                            onChange={(e) => setExamFilter(e.target.value)}
                            className='text-sm font-normal text-slate-600 border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'
                        >
                            <option value="">All</option>
                            <option value="term1">Term 1</option>
                            <option value="term2">Term 2</option>
                        </select>
                    </div>

                    <button
                        type='button'
                        onClick={handleDownloadReport}
                        className='bg-[var(--erp-indigo)] text-white flex items-center gap-x-2 justify-center uppercase text-sm px-6 py-3 border border-[var(--erp-indigo)] rounded-lg hover:opacity-90 transition-colors duration-200 cursor-pointer'
                    >
                        <Download className='w-4 h-4' />
                        Download Report
                    </button>

                    <button
                        type='button'
                        onClick={handleClearFilters}
                        className='bg-[var(--erp-indigo)] text-white uppercase text-sm px-6 py-3 border border-[var(--erp-indigo)] rounded-lg hover:opacity-90 transition-colors duration-200 cursor-pointer'
                    >
                        Clear Filters
                    </button>
                </div>
            </div>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 mt-6'>
                <div className='grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-4'>
                    <div className='bg-[#EEF2FF] border border-[#C7D2FE] rounded-xl p-4 flex justify-center items-center'>
                        <div className='flex flex-col items-center gap-4'>
                            <div className='flex items-center justify-center w-20 h-20 rounded-full bg-[#BFD9F8] p-4'>
                                <CalendarRange className='text-[var(--erp-indigo)] w-10 h-10' />
                            </div>
                            <div className='flex flex-col items-center gap-y-2'>
                                <h3 className='text-lg font-bold text-[var(--erp-ink)]'>Total Working Days</h3>
                                <span className='text-4xl font-bold text-[var(--erp-ink)]'>{totalWorkingDays}</span>
                            </div>
                        </div>
                    </div>
                    <div className='bg-[#F1FCF2] border border-[#D1E7CC] rounded-xl p-4 flex justify-center items-center'>
                        <div className='flex flex-col items-center gap-4'>
                            <div className='flex items-center justify-center w-20 h-20 rounded-full bg-[#C7E9C7] p-4'>
                                <CircleCheck className='text-[#0B6D2C] w-10 h-10' />
                            </div>
                            <div className='flex flex-col items-center gap-y-2'>
                                <h3 className='text-lg font-bold text-[#0B6D2C]'>Present Days</h3>
                                <span className='text-4xl font-bold text-[#0B6D2C]'>{presentDays}</span>
                            </div>
                        </div>
                    </div>
                    <div className='bg-[#FDF3F4] border border-[#F5D7DA] rounded-xl p-4 flex justify-center items-center'>
                        <div className='flex flex-col items-center gap-4'>
                            <div className='flex items-center justify-center w-20 h-20 rounded-full bg-[#F2C9CB] p-4'>
                                <XCircle className='text-[#980E0F] w-10 h-10' />
                            </div>
                            <div className='flex flex-col items-center gap-y-2'>
                                <h3 className='text-lg font-bold text-[#980E0F]'>Absent Days</h3>
                                <span className='text-4xl font-bold text-[#980E0F]'>{absentDays}</span>
                            </div>
                        </div>
                    </div>
                    <div className='bg-[#EEF2FF] border border-[#C7D2FE] rounded-xl p-4 flex justify-center items-center'>
                        <div className='flex flex-col items-center gap-4'>
                            <div className='flex items-center justify-center w-20 h-20 rounded-full bg-[#E1D7FD] p-4'>
                                <BadgePercent className='text-[var(--erp-indigo)] w-10 h-10' />
                            </div>
                            <div className='flex flex-col items-center gap-y-2'>
                                <h3 className='text-lg font-bold text-[var(--erp-indigo)]'>Attendance Percentage</h3>
                                <span className='text-4xl font-bold text-[var(--erp-indigo)]'>{overallPercentage.toFixed(2)}%</span>
                                <span className={`text-sm font-medium ${overallPercentage >= 75 ? 'text-[#008000]' : 'text-[#D32F2F]'}`}>
                                    {overallPercentage >= 75 ? 'Good' : 'Needs Attention'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-x-6 gap-y-4 mt-6'>
                <div className='col-span-4'>
                    <AttendanceCalendar />
                </div>

                <div className='col-span-2'>
                    <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-6 flex flex-col gap-6 h-full'>
                        <h3 className='text-xl font-bold text-[var(--erp-ink)] text-center'>Overall Attendance</h3>

                        <div className='relative w-[200px] h-[200px] mx-auto shrink-0'>
                            <ReactECharts
                                option={attendanceChartOption}
                                style={{ height: '200px', width: '200px' }}
                                opts={{ renderer: 'svg' }}
                            />
                            <div className='absolute inset-0 flex flex-col items-center justify-center pointer-events-none'>
                                <span className='text-2xl font-bold text-[var(--erp-ink)]'>
                                    {attendanceStats.percentage.toFixed(2)}%
                                </span>
                                <span className='text-sm font-medium text-[#FF8C00] mt-1'>
                                    {attendanceStats.percentage >= 75 ? 'Good' : 'Needs Attention'}
                                </span>
                            </div>
                        </div>

                        <div className='flex flex-col gap-4'>
                            <div className='flex items-center justify-between'>
                                <span className='text-base font-bold text-[var(--erp-ink)]'>Total Classes</span>
                                <span className='text-base font-bold text-[var(--erp-ink)]'>{attendanceStats.totalClasses}</span>
                            </div>
                            <div className='flex items-center justify-between'>
                                <span className='text-base font-bold text-[var(--erp-ink)]'>Classes Attended</span>
                                <span className='text-base font-bold text-[var(--erp-ink)]'>{attendanceStats.classesAttended}</span>
                            </div>
                            <div className='flex items-center justify-between'>
                                <span className='text-base font-bold text-[var(--erp-ink)]'>Classes Missed</span>
                                <span className='text-base font-bold text-[var(--erp-ink)]'>{attendanceStats.classesMissed}</span>
                            </div>
                        </div>

                        <hr className='border-t border-[#E0E0E0] rounded-full' />

                        <p className='text-sm text-slate-600'>
                            Note: Minimum {attendanceStats.minimumRequired}% attendance required
                        </p>
                    </div>
                </div>
            </div>


            <div className='grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-x-6 gap-y-4 mt-6'>
                <div className='col-span-4'>
                    <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-6'>
                        <h3 className='text-lg font-bold text-[var(--erp-ink)] mb-4'>Subject-wise Attendance Summary</h3>
                        <div className="relative overflow-x-auto">
                            <table className="w-full text-sm text-left rtl:text-right tabular-nums">
                                <thead className="text-xs bg-[var(--erp-canvas)] whitespace-nowrap rounded-lg">
                                    <tr>
                                        <th className="px-4 py-3.5 text-[var(--erp-ink)] font-semibold rounded-s-lg">Subject</th>
                                        <th className="px-4 py-3.5 text-[var(--erp-ink)] font-semibold text-center">Total Classes</th>
                                        <th className="px-4 py-3.5 text-[var(--erp-ink)] font-semibold text-center">Present</th>
                                        <th className="px-4 py-3.5 text-[var(--erp-ink)] font-semibold text-center">Absent</th>
                                        <th className="px-4 py-3.5 text-[var(--erp-ink)] font-semibold text-center rounded-e-lg">Percentage</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {subjectWiseAttendance.map((row) => (
                                        <tr
                                            key={row.subject}
                                            className="border-b text-[var(--erp-ink)] border-[#E0E0E0] hover:bg-[var(--erp-canvas)]"
                                        >
                                            <td className="px-4 py-4 font-medium rounded-s-lg">{row.subject}</td>
                                            <td className="px-4 py-4 text-center">{row.total}</td>
                                            <td className="px-4 py-4 text-center">{row.present}</td>
                                            <td className="px-4 py-4 text-center">{row.absent}</td>
                                            <td className="px-4 py-4 rounded-e-lg">
                                                <div className="flex flex-col items-center gap-1.5 min-w-[90px] mx-auto">
                                                    <span className="font-medium">{row.percentage.toFixed(2)}%</span>
                                                    <div className="w-full h-1.5 bg-[#E0E0E0] rounded-full overflow-hidden">
                                                        <div
                                                            className="h-full bg-[#047857] rounded-full"
                                                            style={{ width: `${row.percentage}%` }}
                                                        />
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className='col-span-2'>
                    <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-6 flex flex-col h-full'>
                        <h3 className='text-lg font-bold text-[var(--erp-ink)] mb-4'>Recent Attendance</h3>

                        <div className='flex flex-col gap-5 flex-1'>
                            {recentAttendance.map((item) => (
                                <div key={`${item.date}-${item.subject}`} className='flex items-center gap-3'>
                                    <span
                                        className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center text-sm font-bold ${recentStatusStyles[item.status]}`}
                                    >
                                        {item.status}
                                    </span>
                                    <div className='flex flex-1 items-center justify-between gap-2 min-w-0'>
                                        <span className='text-sm font-bold text-[var(--erp-ink)] whitespace-nowrap'>{item.date}</span>
                                        <span className='text-sm text-[var(--erp-ink)] truncate'>{item.subject}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <NavLink to={`${routePrefix}/class/attendance-report`} className='flex justify-center items-center gap-1.5 text-base font-medium text-[var(--erp-indigo)] text-center underline-offset-8 underline decoration-[var(--erp-indigo)] mt-6 hover:opacity-80 transition-opacity cursor-pointer'>
                            View Full Report
                            <ArrowRight className='w-4 h-4' />
                        </NavLink>
                    </div>
                </div>
            </div>

        </section>
    )
}

export default AttendanceDetails