import React from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import PersonalInfo from './Components/PersonalInfo'
import DrivingInfo from './Components/DrivingInfo'
import EmploymentInfo from './Components/EmploymentInfo'
import AccountInfo from './Components/AccountInfo'
import UploadDocuments from './Components/UploadDocuments'
import VehicleAssignment from './Components/VehicleAssignment'

const AddDriverList = () => {
    const navigate = useNavigate()

    const handleSave = () => {
        toast.success('Driver profile registered successfully')
        navigate(-1)
    }

    const handleDiscard = () => {
        navigate(-1)
    }
    return (
        <div>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Personal Information</h2>
                <PersonalInfo />
            </div>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 mt-6'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Driving Information</h2>
                <DrivingInfo />
            </div>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 mt-6'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Vehicle Assignment</h2>
                <VehicleAssignment />
            </div>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 mt-6'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Employment Information</h2>
                <EmploymentInfo />
            </div>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 mt-6'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Account Information</h2>
                <AccountInfo />
            </div>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 mt-6'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Documents Upload - <span className='text-base text-slate-600 font-normal'>Upload the document file as image or Pdf with high resolution. Max file Size 2Mb</span></h2>
                <UploadDocuments />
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
        </div>
    )
}

export default AddDriverList