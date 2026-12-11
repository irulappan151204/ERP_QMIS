import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { toast } from 'react-toastify'
import ExtraClassForm from './Components/ExtraClassForm'

const AddExtraClass = ({ listPath = null }) => {
    const navigate = useNavigate()
    const location = useLocation()

    const resolvedListPath = listPath || (
        location.pathname.startsWith('/principal')
            ? '/principal/class/extra-class'
            : location.pathname.startsWith('/coordinator')
                ? '/coordinator/class/extra-class'
                : '/teacher/class/extra-class'
    )

    const handleSave = () => {
        toast.success('Extended class scheduled successfully')
        navigate(resolvedListPath)
    }

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Extended Class Information</h2>
                <ExtraClassForm />
            </div>

            <div className='flex sm:justify-end justify-center gap-x-4 mt-6'>
                <button
                    type='button'
                    onClick={() => navigate(resolvedListPath)}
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

export default AddExtraClass
