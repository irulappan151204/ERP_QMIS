import React from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import ProfileUpload from './ProfileUpload';

const AddGatePass = () => {
    const navigate = useNavigate()

    const handleSave = () => {
        toast.success('Gate pass saved successfully')
        navigate(-1)
    }

    const handleDiscard = () => {
        navigate(-1)
    }

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Gate Pass Information</h2>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 lg:mt-8 mt-2'>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Gate Pass ID:</label>
                        <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Pass Type:</label>
                        <select name="" id="" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'>
                            <option value="">Visitor</option>
                            <option value="">Parent</option>
                            <option value="">Vendor</option>
                            <option value="">Other</option>
                        </select>
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Name:</label>
                        <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Mobile Number:</label>
                        <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Purpose of Visit:</label>
                        <input type="text" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>In Time:</label>
                        <input type="time" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
                    </div>
                    <div className='flex gap-2 col-span-1 md:col-span-3 lg:col-span-3'>
                        <div className='flex flex-col gap-y-2 w-full'>
                            <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Out Time:</label>
                            <input type="time" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full' />
                        </div>

                        <div className='flex flex-col gap-y-2 w-full'>
                            <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Approved By:</label>
                            <select name="" id="" className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'>
                                <option value="">Principal</option>
                                <option value="">Director of Academics (DA)</option>
                                <option value="">Admin</option>
                                <option value="">Other</option>
                            </select>
                        </div>
                    </div>
                    <div className='cols-span-1 md:col-span-3 lg:col-span-3'>
                        <div className='flex flex-col gap-y-2'>
                            <label htmlFor="" className='text-sm font-medium text-[var(--erp-ink)]'>Upload Image:</label>
                            <ProfileUpload />
                        </div>
                    </div>
                </div>
            </div>


            <div className='flex sm:justify-end justify-center gap-x-4 mt-6'>
                <button type='button' onClick={handleDiscard} className='bg-white text-[var(--erp-indigo)] text-sm text-center px-6 py-2.5 min-h-10 rounded-xl font-medium border border-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white hover:border-[var(--erp-indigo)] transition-colors duration-200 cursor-pointer md:w-auto w-full'>
                    Discard Changes
                </button>
                <button type='button' onClick={handleSave} className='bg-[var(--erp-indigo)] text-white text-sm text-center px-6 py-2.5 min-h-10 rounded-xl font-medium border border-[var(--erp-indigo)] hover:opacity-90 transition-colors duration-200 cursor-pointer md:w-auto w-full'>
                    Save Changes
                </button>
            </div>
        </section>
    )
}

export default AddGatePass
