import React from 'react'

const EmploymentInfo = () => {
    return (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 lg:mt-8 mt-2'>
            <div className='flex flex-col gap-y-2'>
                <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Employee Type:</label>
                <select name="" id="" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'>
                    <option value="">Full Time</option>
                </select>
            </div>
            <div className='flex flex-col gap-y-2'>
                <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Salary:</label>
                <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
            </div>
            <div className='flex flex-col gap-y-2'>
                <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Work Shift:</label>
                <select name="" id="" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'>
                    <option value="">Morning</option>
                </select>
            </div>
            <div className='flex flex-col gap-y-2'>
                <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Assigned Class:</label>
                <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
            </div>
            <div className='flex flex-col gap-y-2'>
                <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Assigned Subjects:</label>
                <select name="" id="" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'>
                    <option value="">Science</option>
                </select>
            </div>
        </div>
    )
}

export default EmploymentInfo