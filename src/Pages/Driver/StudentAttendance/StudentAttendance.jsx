import React, { useMemo, useState } from 'react'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import {
    Bus,
    Calendar,
    CheckCircle2,
    MapPin,
    Moon,
    Search,
    Sun,
    UserX,
    XCircle,
} from 'lucide-react'
import noProfile from '../../../assets/images/no-profile.png'
import {
    ATTENDANCE_PERIODS,
    ATTENDANCE_PHASES,
    SCHOOL_NAME,
    STUDENT_ATTENDANCE,
    filterStudents,
    getAttendanceLocation,
    getLocationColumnLabel,
    getPhaseStats,
    statusStyles,
} from './studentAttendanceData'

const periodKey = (period) => period.toLowerCase()

const StudentAttendance = () => {
    const [attendanceDate, setAttendanceDate] = useState(new Date())
    const [period, setPeriod] = useState('Morning')
    const [phase, setPhase] = useState('pickup')
    const [search, setSearch] = useState('')
    const [records, setRecords] = useState(STUDENT_ATTENDANCE)

    const filteredRecords = useMemo(
        () => filterStudents(records, search),
        [records, search],
    )

    const stats = useMemo(
        () => getPhaseStats(filteredRecords, period, phase),
        [filteredRecords, period, phase],
    )

    const phaseOptions = ATTENDANCE_PHASES[period]
    const activePhase = phaseOptions.find((item) => item.key === phase)
    const locationColumnLabel = getLocationColumnLabel(period, phase)

    const handlePeriodChange = (nextPeriod) => {
        setPeriod(nextPeriod)
        setPhase(ATTENDANCE_PHASES[nextPeriod][0].key)
    }

    const markAttendance = (studentId, status) => {
        setRecords((prev) => prev.map((record) => {
            if (record.id !== studentId) return record
            const bucket = periodKey(period)
            return {
                ...record,
                [bucket]: {
                    ...record[bucket],
                    [phase]: status,
                },
            }
        }))
    }

    const currentStatus = (record) => record[periodKey(period)]?.[phase] ?? 'Pending'

    return (
        <section className='space-y-5'>
            <div className='rounded-2xl overflow-hidden shadow-2xs border border-[var(--erp-line)]'>
                <div className='bg-[var(--erp-paper)] border-b border-[var(--erp-line)] px-4 md:px-6 py-5 text-[var(--erp-ink)]'>
                    <div className='flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4'>
                        <div>
                            <p className='text-[var(--erp-slate)] text-xs font-semibold uppercase tracking-wide'>Daily Transport</p>
                            <h1 className='text-2xl md:text-3xl font-bold text-[var(--erp-ink)] mt-1'>Student Attendance</h1>
                            <p className='text-[var(--erp-slate)] text-sm mt-2 flex items-center gap-2'>
                                <Bus size={16} className='text-[var(--erp-indigo)]' />
                                Erode Central Route · TN 33 AB 1234
                            </p>
                        </div>
                        <div className='flex flex-col gap-1 min-w-[200px]'>
                            <label className='text-[var(--erp-slate)] text-xs font-semibold uppercase'>Attendance Date</label>
                            <div className='relative'>
                                <DatePicker
                                    selected={attendanceDate}
                                    onChange={(date) => setAttendanceDate(date)}
                                    dateFormat='dd-MM-yyyy'
                                    className='w-full text-sm text-[var(--erp-ink)] bg-white border border-[var(--erp-line)] rounded-xl px-3 py-2.5 pr-10 focus:outline-none focus:border-[var(--erp-indigo)]'
                                />
                                <Calendar size={16} className='absolute right-3 top-1/2 -translate-y-1/2 text-[var(--erp-indigo)] pointer-events-none' />
                            </div>
                        </div>
                    </div>

                    <div className='mt-5 flex flex-wrap gap-2'>
                        {ATTENDANCE_PERIODS.map((item) => (
                            <button
                                key={item}
                                type='button'
                                onClick={() => handlePeriodChange(item)}
                                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                                    period === item
                                        ? 'bg-[var(--erp-indigo)] text-white shadow-2xs'
                                        : 'bg-[var(--erp-canvas)] text-[var(--erp-slate)] border border-[var(--erp-line)] hover:bg-[var(--erp-indigo-soft)] hover:text-[var(--erp-indigo)]'
                                }`}
                            >
                                {item === 'Morning' ? <Sun size={16} /> : <Moon size={16} />}
                                {item}
                            </button>
                        ))}
                    </div>

                    <div className='mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3'>
                        {phaseOptions.map((item) => (
                            <button
                                key={item.key}
                                type='button'
                                onClick={() => setPhase(item.key)}
                                className={`text-left rounded-xl px-4 py-3 border transition-colors cursor-pointer ${
                                    phase === item.key
                                        ? 'bg-[var(--erp-indigo-soft)] text-[var(--erp-indigo)] border-[var(--erp-indigo)]'
                                        : 'bg-[var(--erp-canvas)] text-[var(--erp-ink)] border-[var(--erp-line)] hover:border-[var(--erp-indigo)]/50'
                                }`}
                            >
                                <p className='font-semibold text-sm'>{item.label} Attendance</p>
                                <p className={`text-xs mt-0.5 ${phase === item.key ? 'text-[var(--erp-indigo-strong)]' : 'text-[var(--erp-slate)]'}`}>
                                    {item.subtitle}
                                </p>
                            </button>
                        ))}
                    </div>
                </div>

                <div className='bg-[#F4F6FF] px-4 md:px-6 py-4 grid grid-cols-2 lg:grid-cols-4 gap-3'>
                    {[
                        { label: 'Total Students', value: stats.total, tone: 'text-[var(--erp-indigo)]' },
                        { label: 'Present', value: stats.present, tone: 'text-[#2E7D32]' },
                        { label: 'Absent', value: stats.absent, tone: 'text-[#C62828]' },
                        { label: 'Pending', value: stats.pending, tone: 'text-[#F57F17]' },
                    ].map((item) => (
                        <div key={item.label} className='bg-white rounded-xl px-4 py-3 border border-[#E8EAFF]'>
                            <p className='text-xs text-[var(--erp-slate)] font-medium'>{item.label}</p>
                            <p className={`text-2xl font-bold mt-1 ${item.tone}`}>{item.value}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className='bg-white rounded-2xl shadow-xs border border-[var(--erp-canvas)] p-4'>
                <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5'>
                    <div>
                        <h2 className='text-lg font-semibold text-[var(--erp-ink)]'>
                            {period}
                            {' '}
                            {activePhase?.label}
                            {' '}
                            List
                        </h2>
                        <p className='text-sm text-[var(--erp-slate)] mt-0.5'>
                            {period === 'Morning' && phase === 'pickup' && "Mark pickup at each student's respective bus stop."}
                            {period === 'Morning' && phase === 'drop' && `Mark drop at ${SCHOOL_NAME}.`}
                            {period === 'Evening' && phase === 'pickup' && `Mark pickup at ${SCHOOL_NAME}.`}
                            {period === 'Evening' && phase === 'drop' && "Mark drop at each student's respective bus stop."}
                        </p>
                    </div>
                    <div className='relative w-full md:max-w-sm'>
                        <Search size={16} className='absolute left-3 top-1/2 -translate-y-1/2 text-slate-600' />
                        <input
                            type='text'
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder='Search student ID, name, bus stop...'
                            className='w-full text-sm text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-xl pl-9 pr-3 py-2.5 focus:outline-none focus:border-[var(--erp-indigo)]'
                        />
                    </div>
                </div>

                <div className='hidden lg:grid grid-cols-[72px_1fr_1fr_1.2fr_auto] gap-4 px-4 py-3 bg-[#EEF2FF] rounded-xl text-xs font-semibold uppercase text-[var(--erp-indigo)] tracking-wide'>
                    <span>Profile</span>
                    <span>Student ID & Name</span>
                    <span>Class & Section</span>
                    <span>{locationColumnLabel}</span>
                    <span className='text-center'>Attendance</span>
                </div>

                <div className='mt-3 space-y-3'>
                    {filteredRecords.length === 0 ? (
                        <div className='text-center py-12 text-[var(--erp-slate)]'>
                            No students found for the selected search.
                        </div>
                    ) : (
                        filteredRecords.map((record) => {
                            const status = currentStatus(record)
                            return (
                                <div
                                    key={record.id}
                                    className='rounded-2xl border border-[var(--erp-canvas)] bg-[var(--erp-canvas)] hover:border-[#515DEF44] hover:shadow-sm transition-colors p-4'
                                >
                                    <div className='grid grid-cols-1 lg:grid-cols-[72px_1fr_1fr_1.2fr_auto] gap-4 lg:items-center'>
                                        <div className='flex items-center gap-3 lg:block'>
                                            <img
                                                src={record.profileImage || noProfile}
                                                alt={record.studentName}
                                                className='size-14 rounded-full object-cover border-2 border-white shadow-md'
                                            />
                                            <div className='lg:hidden'>
                                                <p className='font-semibold text-[var(--erp-ink)]'>{record.studentName}</p>
                                                <p className='text-xs text-[var(--erp-slate)]'>{record.studentId}</p>
                                            </div>
                                        </div>

                                        <div className='hidden lg:block'>
                                            <p className='font-semibold text-[var(--erp-ink)]'>{record.studentName}</p>
                                            <p className='text-sm text-[var(--erp-slate)] mt-0.5'>{record.studentId}</p>
                                        </div>

                                        <div>
                                            <p className='text-xs text-slate-600 lg:hidden mb-1'>Class & Section</p>
                                            <p className='text-sm font-medium text-[var(--erp-ink)]'>{record.classSection}</p>
                                        </div>

                                        <div>
                                            <p className='text-xs text-slate-600 lg:hidden mb-1'>{locationColumnLabel}</p>
                                            <p className='text-sm text-[var(--erp-ink)] inline-flex items-center gap-1.5'>
                                                <MapPin size={14} className='text-[var(--erp-indigo)] shrink-0' />
                                                {getAttendanceLocation(record, period, phase)}
                                            </p>
                                        </div>

                                        <div className='flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-2 lg:min-w-[220px]'>
                                            <span className={`inline-flex items-center justify-center px-3 py-1 rounded-lg text-xs font-semibold border lg:hidden ${statusStyles[status]}`}>
                                                {status}
                                            </span>
                                            <button
                                                type='button'
                                                onClick={() => markAttendance(record.id, 'Present')}
                                                className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                                                    status === 'Present'
                                                        ? 'bg-[#047857] text-white border-[#047857] shadow-sm'
                                                        : 'bg-white text-[#2E7D32] border-[#A5D6A7] hover:bg-[#E8F5E9]'
                                                }`}
                                            >
                                                <CheckCircle2 size={16} />
                                                Present
                                            </button>
                                            <button
                                                type='button'
                                                onClick={() => markAttendance(record.id, 'Absent')}
                                                className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                                                    status === 'Absent'
                                                        ? 'bg-[#DC2626] text-white border-[#DC2626] shadow-sm'
                                                        : 'bg-white text-[#C62828] border-[#EF9A9A] hover:bg-[#FFEBEE]'
                                                }`}
                                            >
                                                <UserX size={16} />
                                                Absent
                                            </button>
                                        </div>
                                    </div>

                                    <div className='hidden lg:flex justify-end mt-2'>
                                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border ${statusStyles[status]}`}>
                                            {status === 'Present' && <CheckCircle2 size={12} />}
                                            {status === 'Absent' && <XCircle size={12} />}
                                            {status}
                                        </span>
                                    </div>
                                </div>
                            )
                        })
                    )}
                </div>
            </div>
        </section>
    )
}

export default StudentAttendance
