import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Calendar } from "lucide-react";

const AddTransportExpenses = () => {
    const navigate = useNavigate()
    const [date, setDate] = useState(new Date());

    const handleSave = () => {
        toast.success('Transport expense saved successfully')
        navigate(-1)
    }

    const handleDiscard = () => {
        navigate(-1)
    }

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Transport Expense Information</h2>

                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 lg:mt-8 mt-2'>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Vehicle Number:</label>
                        <select name="" id="" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'>
                            <option value="">Bus</option>
                            <option value="">Van</option>
                            <option value="">Mini Bus</option>
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Expense Type:</label>
                        <select name="" id="" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'>
                            <option value="">Fuel</option>
                            <option value="">Maintenance</option>
                            <option value="">Repair</option>
                            <option value="">Other</option>
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Amount:</label>
                        <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-[var(--erp-ink)]'>Date:</label>
                        <div className='relative w-full'>
                            <DatePicker
                                selected={date}
                                onChange={(date) => setDate(date)}
                                isClearable={true}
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
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Description:</label>
                        <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Paid To:</label>
                        <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Status:</label>
                        <select name="" id="" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'>
                            <option value="">Bus</option>
                            <option value="">Van</option>
                            <option value="">Mini Bus</option>
                        </select>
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

export default AddTransportExpenses