import React, { useState } from 'react'
import StateCityFields from '../../../../Common/CommonComponents/StateCityFields'
import CountrySelect from '../../../../Common/CommonComponents/CountrySelect'

const inputClass = 'text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'

const ParentsInfo = () => {
    const [state, setState] = useState('')
    const [city, setCity] = useState('')
    const [country, setCountry] = useState('')

    return (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 lg:mt-8 mt-2'>
            <div className='flex flex-col gap-y-2'>
                <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Father's Name:</label>
                <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
            </div>
            <div className='flex flex-col gap-y-2'>
                <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Mother's Name:</label>
                <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
            </div>
            <div className='flex flex-col gap-y-2'>
                <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Father's Occupation</label>
                <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
            </div>
            <div className='flex flex-col gap-y-2'>
                <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Mother's Occupation</label>
                <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
            </div>
            <div className='flex flex-col gap-y-2'>
                <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Father's Yearly Income:</label>
                <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
            </div>
            <div className='flex flex-col gap-y-2'>
                <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Mother's Yearly Income:</label>
                <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
            </div>
            <div className='flex flex-col gap-y-2'>
                <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Siblings:</label>
                <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
            </div>
            <div className='flex flex-col gap-y-2'>
                <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Address</label>
                <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
            </div>
            <CountrySelect
                id='parentCountry'
                value={country}
                onChange={setCountry}
                selectClassName={inputClass}
            />
            <StateCityFields
                state={state}
                city={city}
                onStateChange={setState}
                onCityChange={setCity}
                stateId='parentState'
                cityId='parentCity'
            />
            <div className='flex flex-col gap-y-2'>
                <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Zip Code:</label>
                <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
            </div>
            <div className='flex flex-col gap-y-2'>
                <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Mobile Number:</label>
                <input type='text' name="" id="" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
            </div>
            <div className='flex flex-col gap-y-2'>
                <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Alternative Mobile Number:</label>
                <input type='text' name="" id="" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
            </div>
            <div className='flex flex-col gap-y-2'>
                <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Email:</label>
                <input type='text' name="" id="" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
            </div>
        </div>
    )
}

export default ParentsInfo