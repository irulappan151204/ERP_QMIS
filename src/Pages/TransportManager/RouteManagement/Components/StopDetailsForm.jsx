import React from 'react'

const inputClass =
    'text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'

const StopDetailsForm = ({ stop, index = 0 }) => (
    <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 ${index > 0 ? 'mt-8 pt-8 border-t border-[var(--erp-line)]' : 'lg:mt-8 mt-2'}`}>
        <div className='flex flex-col gap-y-2'>
            <label className='text-sm font-medium text-[var(--erp-ink)]'>Start Location:</label>
            <input type='text' defaultValue={stop?.startLocation ?? ''} className={inputClass} />
        </div>
        <div className='flex flex-col gap-y-2'>
            <label className='text-sm font-medium text-[var(--erp-ink)]'>End Location:</label>
            <input type='text' defaultValue={stop?.endLocation ?? ''} className={inputClass} />
        </div>
        <div className='flex flex-col gap-y-2'>
            <label className='text-sm font-medium text-[var(--erp-ink)]'>Pick Up Time:</label>
            <input type='text' defaultValue={stop?.pickUpTime ?? ''} placeholder='e.g. 06:45 AM' className={inputClass} />
        </div>
        <div className='flex flex-col gap-y-2'>
            <label className='text-sm font-medium text-[var(--erp-ink)]'>Drop Time:</label>
            <input type='text' defaultValue={stop?.dropTime ?? ''} placeholder='e.g. 07:00 AM' className={inputClass} />
        </div>
        <div className='flex flex-col gap-y-2'>
            <label className='text-sm font-medium text-[var(--erp-ink)]'>Yearly Fees:</label>
            <input type='text' defaultValue={stop?.yearlyFees ?? ''} className={inputClass} />
        </div>
        <div className='flex flex-col gap-y-2'>
            <label className='text-sm font-medium text-[var(--erp-ink)]'>Half Yearly Fees:</label>
            <input type='text' defaultValue={stop?.halfYearlyFees ?? ''} className={inputClass} />
        </div>
        <div className='flex flex-col gap-y-2'>
            <label className='text-sm font-medium text-[var(--erp-ink)]'>Quarterly Fees:</label>
            <input type='text' defaultValue={stop?.quarterlyFees ?? ''} className={inputClass} />
        </div>
        <div className='flex flex-col gap-y-2'>
            <label className='text-sm font-medium text-[var(--erp-ink)]'>Monthly Fees:</label>
            <input type='text' defaultValue={stop?.monthlyFees ?? ''} className={inputClass} />
        </div>
    </div>
)

export default StopDetailsForm
