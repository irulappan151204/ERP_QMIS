import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { Calendar } from 'lucide-react'
import { toast } from 'react-toastify'
import {
    CLASS_OPTIONS,
    SUBJECT_OPTIONS,
    ROOM_OPTIONS,
    INVIGILATOR_OPTIONS,
    addExamDetail,
} from './examDetailsData'

const AddExamDetails = () => {
    const navigate = useNavigate()
    const [examName, setExamName] = useState('')
    const [className, setClassName] = useState(CLASS_OPTIONS[0])
    const [subject, setSubject] = useState(SUBJECT_OPTIONS[0])
    const [examDate, setExamDate] = useState(new Date())
    const [startTime, setStartTime] = useState('09:00')
    const [endTime, setEndTime] = useState('12:00')
    const [room, setRoom] = useState(ROOM_OPTIONS[0])
    const [invigilator, setInvigilator] = useState(INVIGILATOR_OPTIONS[0])

    const handleSave = (e) => {
        e.preventDefault()
        if (!examName.trim()) {
            toast.error('Exam name is required.')
            return
        }

        const dateStr = examDate ? examDate.toLocaleDateString('en-GB').replace(/\//g, '-') : ''

        try {
            addExamDetail({
                examName: examName.trim(),
                className,
                section: 'A',
                subject,
                examDate: dateStr,
                startTime: startTime ? `${startTime}` : '09:00 AM',
                endTime: endTime ? `${endTime}` : '12:00 PM',
                room,
                invigilator,
            })
            toast.success('Exam details saved successfully!')
            navigate('/admin/exam-details/exam-details-list')
        } catch (err) {
            toast.error('Failed to save exam details: ' + err.message)
        }
    }

    return (
        <section>
            <form onSubmit={handleSave}>
                <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                    <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Exam Details Information</h2>

                    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 lg:mt-8 mt-2'>
                        <div className='flex flex-col gap-y-2'>
                            <label htmlFor='exam-name' className='text-sm font-medium text-[var(--erp-ink)]'>Exam Name:</label>
                            <input
                                id='exam-name'
                                type='text'
                                value={examName}
                                onChange={(e) => setExamName(e.target.value)}
                                placeholder='e.g. Mid Term Assessment'
                                required
                                className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'
                            />
                        </div>
                        <div className='flex flex-col gap-y-2'>
                            <label htmlFor='class-select' className='text-sm font-medium text-[var(--erp-ink)]'>Class:</label>
                            <select
                                id='class-select'
                                value={className}
                                onChange={(e) => setClassName(e.target.value)}
                                className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full bg-white'
                            >
                                {CLASS_OPTIONS.map((c) => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                        </div>
                        <div className='flex flex-col gap-y-2'>
                            <label htmlFor='subject-select' className='text-sm font-medium text-[var(--erp-ink)]'>Subject:</label>
                            <select
                                id='subject-select'
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full bg-white'
                            >
                                {SUBJECT_OPTIONS.map((s) => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </div>
                        <div className='flex flex-col gap-y-2'>
                            <label className='text-sm font-medium text-[var(--erp-ink)]'>Exam Date:</label>
                            <div className='relative w-full'>
                                <DatePicker
                                    selected={examDate}
                                    onChange={(date) => setExamDate(date)}
                                    isClearable={true}
                                    dateFormat='dd/MM/yyyy'
                                    showMonthYearDropdown={true}
                                    scrollableMonthYearDropdown={true}
                                    className='w-full text-sm text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-3 py-3 pr-10 focus:outline-none'
                                />
                                <Calendar
                                    size={16}
                                    className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none'
                                />
                            </div>
                        </div>
                        <div className='flex flex-col gap-y-2'>
                            <label htmlFor='start-time' className='text-sm font-medium text-[var(--erp-ink)]'>Start Time:</label>
                            <input
                                id='start-time'
                                type='time'
                                value={startTime}
                                onChange={(e) => setStartTime(e.target.value)}
                                className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'
                            />
                        </div>
                        <div className='flex flex-col gap-y-2'>
                            <label htmlFor='end-time' className='text-sm font-medium text-[var(--erp-ink)]'>End Time:</label>
                            <input
                                id='end-time'
                                type='time'
                                value={endTime}
                                onChange={(e) => setEndTime(e.target.value)}
                                className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'
                            />
                        </div>
                        <div className='flex flex-col gap-y-2'>
                            <label htmlFor='room-select' className='text-sm font-medium text-[var(--erp-ink)]'>Room:</label>
                            <select
                                id='room-select'
                                value={room}
                                onChange={(e) => setRoom(e.target.value)}
                                className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full bg-white'
                            >
                                {ROOM_OPTIONS.map((r) => (
                                    <option key={r} value={r}>{r}</option>
                                ))}
                            </select>
                        </div>
                        <div className='flex flex-col gap-y-2'>
                            <label htmlFor='invigilator-select' className='text-sm font-medium text-[var(--erp-ink)]'>Invigilator:</label>
                            <select
                                id='invigilator-select'
                                value={invigilator}
                                onChange={(e) => setInvigilator(e.target.value)}
                                className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full bg-white'
                            >
                                {INVIGILATOR_OPTIONS.map((inv) => (
                                    <option key={inv} value={inv}>{inv}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                <div className='flex sm:justify-end justify-center gap-x-4 mt-6'>
                    <button
                        type='button'
                        onClick={() => navigate('/admin/exam-details/exam-details-list')}
                        className='bg-white text-[var(--erp-indigo)] text-sm text-center px-6 py-2.5 min-h-10 rounded-xl font-medium border border-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white transition-colors duration-200 cursor-pointer md:w-auto w-full'
                    >
                        Discard Changes
                    </button>
                    <button
                        type='submit'
                        className='bg-[var(--erp-indigo)] text-white text-sm text-center px-6 py-2.5 min-h-10 rounded-xl font-medium border border-[var(--erp-indigo)] hover:opacity-90 transition-colors duration-200 cursor-pointer md:w-auto w-full'
                    >
                        Save Changes
                    </button>
                </div>
            </form>
        </section>
    )
}

export default AddExamDetails
