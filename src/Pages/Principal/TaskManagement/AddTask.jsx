import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { Calendar } from 'lucide-react'
import AttachmentsUpload from './Components/AttachmentsUpload'

const inputClass =
    'text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'

const AddTask = () => {
    const navigate = useNavigate()
    const [scheduledDate, setScheduledDate] = useState(new Date())

    const handleSave = () => {
        toast.success('Task created successfully')
        navigate(-1)
    }

    const handleDiscard = () => {
        navigate(-1)
    }

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Add Task Management Information</h2>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 lg:mt-8 mt-2'>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="enquiry-name" className='text-sm font-medium text-[var(--erp-ink)]'>Task ID:</label>
                        <input type="text" id="enquiry-name" className={inputClass} />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="enquiry-mobile" className='text-sm font-medium text-[var(--erp-ink)]'>Task Title:</label>
                        <input type="tel" id="enquiry-mobile" className={inputClass} />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="enquiry-reason" className='text-sm font-medium text-[var(--erp-ink)]'>Task Description:</label>
                        <input type="text" id="enquiry-reason" className={inputClass} />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="enquiry-reason" className='text-sm font-medium text-[var(--erp-ink)]'>Assigned To:</label>
                        <input type="text" id="enquiry-reason" className={inputClass} />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="enquiry-reason" className='text-sm font-medium text-[var(--erp-ink)]'>Priority:</label>
                        <input type="text" id="enquiry-reason" className={inputClass} />
                    </div>
                    <div className='flex flex-col gap-y-2 w-full'>
                        <label htmlFor="enquiry-scheduled-date" className='text-sm font-medium text-[var(--erp-ink)]'>Assigned Date:</label>
                        <div className='relative'>
                            <DatePicker
                                id="enquiry-scheduled-date"
                                selected={scheduledDate}
                                onChange={(date) => setScheduledDate(date)}
                                dateFormat="dd/MM/yyyy"
                                isClearable
                                className="w-full text-sm text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-3 py-3 pr-10 focus:outline-none"
                            />
                            <Calendar
                                size={16}
                                className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none'
                            />
                        </div>
                    </div>
                    <div className='flex flex-col gap-y-2 w-full'>
                        <label htmlFor="enquiry-scheduled-date" className='text-sm font-medium text-[var(--erp-ink)]'>Due Date:</label>
                        <div className='relative'>
                            <DatePicker
                                id="enquiry-scheduled-date"
                                selected={scheduledDate}
                                onChange={(date) => setScheduledDate(date)}
                                dateFormat="dd/MM/yyyy"
                                isClearable
                                className="w-full text-sm text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-3 py-3 pr-10 focus:outline-none"
                            />
                            <Calendar
                                size={16}
                                className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none'
                            />
                        </div>
                    </div>

                    <div className='flex flex-col gap-y-2 w-full'>
                        <label htmlFor="enquiry-reason" className='text-sm font-medium text-[var(--erp-ink)]'>Status:</label>
                        <select name="" id="" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'>
                            <option value="">Select Status</option>
                            <option value="pending">Pending</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>
                        </select>
                    </div>

                    <div className='col-span-3 flex flex-col gap-y-2'>
                        <label htmlFor="enquiry-reason" className='text-sm font-medium text-[var(--erp-ink)]'>Upload Document:</label>
                        <AttachmentsUpload />
                    </div>
                </div>

            </div>

            <div className='flex sm:justify-end justify-center gap-x-4 mt-6'>
                <button
                    type='button'
                    onClick={handleDiscard}
                    className='bg-white text-[var(--erp-indigo)] text-sm text-center px-6 py-2.5 min-h-10 rounded-xl font-medium border border-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white hover:border-[var(--erp-indigo)] transition-colors duration-200 cursor-pointer md:w-auto w-full'
                >
                    Discard Changes
                </button>
                <button
                    type='button'
                    onClick={handleSave}
                    className='bg-[var(--erp-indigo)] text-white text-sm text-center px-6 py-2.5 min-h-10 rounded-xl font-medium border border-[var(--erp-indigo)] hover:opacity-90 transition-colors duration-200 cursor-pointer md:w-auto w-full'
                >
                    Save Changes
                </button>
            </div>
        </section>
    )
}

export default AddTask