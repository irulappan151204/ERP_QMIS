import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { Calendar } from 'lucide-react'
import ProofUpload from './Components/ProofUpload'

const inputClass =
    'text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'

const AddDocuments = () => {
    const navigate = useNavigate()
    const [scheduledDate, setScheduledDate] = useState(new Date())

    const handleSave = () => {
        toast.success('Document uploaded successfully')
        navigate(-1)
    }

    const handleDiscard = () => {
        navigate(-1)
    }

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Add Documents Information</h2>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 lg:mt-8 mt-2'>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="enquiry-name" className='text-sm font-medium text-[var(--erp-ink)]'>Document ID:</label>
                        <input type="text" id="enquiry-name" className={inputClass} />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="enquiry-mobile" className='text-sm font-medium text-[var(--erp-ink)]'>Document Name:</label>
                        <input type="tel" id="enquiry-mobile" className={inputClass} />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="enquiry-reason" className='text-sm font-medium text-[var(--erp-ink)]'>Document Format:</label>
                        <input type="text" id="enquiry-reason" className={inputClass} />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="enquiry-reason" className='text-sm font-medium text-[var(--erp-ink)]'>Document Category:</label>
                        <input type="text" id="enquiry-reason" className={inputClass} />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="enquiry-reason" className='text-sm font-medium text-[var(--erp-ink)]'>Document Description:</label>
                        <input type="text" id="enquiry-reason" className={inputClass} />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="enquiry-reason" className='text-sm font-medium text-[var(--erp-ink)]'>Uploaded By:</label>
                        <input type="text" id="enquiry-reason" className={inputClass} />
                    </div>
                    <div className='col-span-3 flex gap-2'>
                        <div className='flex flex-col gap-y-2 w-full'>
                            <label htmlFor="enquiry-scheduled-date" className='text-sm font-medium text-[var(--erp-ink)]'>Upload Date:</label>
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
                            <label htmlFor="enquiry-reason" className='text-sm font-medium text-[var(--erp-ink)]'>Visible To:</label>
                            <select name="" id="" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'>
                                <option value="">Select Visible To</option>
                                <option value="admin">Admin</option>
                                <option value="teacher">Teacher</option>
                                <option value="student">Student</option>
                                <option value="parent">Parent</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                    </div>
                    <div className='col-span-3 flex flex-col gap-y-2'>
                        <label htmlFor="enquiry-reason" className='text-sm font-medium text-[var(--erp-ink)]'>Upload Document:</label>
                        <ProofUpload />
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

export default AddDocuments