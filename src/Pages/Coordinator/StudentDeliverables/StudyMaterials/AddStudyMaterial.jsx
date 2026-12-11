import React from 'react'
import { useNavigate } from 'react-router-dom'
import StudyMaterialForm from './Components/StudyMaterialForm'
import { addStudyMaterial, DEFAULT_ROUTE_BASE } from './studyMaterialsData'

const AddStudyMaterial = ({ routeBase = DEFAULT_ROUTE_BASE }) => {
    const navigate = useNavigate()

    const handleSave = (values) => {
        addStudyMaterial(values)
        navigate(routeBase)
    }

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Study Material Information</h2>
                <StudyMaterialForm formId='study-material-form' onSubmit={handleSave} />
            </div>

            <div className='flex sm:justify-end justify-center gap-x-4 mt-6'>
                <button
                    type='button'
                    onClick={() => navigate(routeBase)}
                    className='bg-white text-[var(--erp-indigo)] text-sm text-center px-6 py-2.5 min-h-10 rounded-xl font-medium border border-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white hover:border-[var(--erp-indigo)] transition-colors duration-200 cursor-pointer md:w-auto w-full'
                >
                    Discard Changes
                </button>
                <button
                    type='submit'
                    form='study-material-form'
                    className='bg-[var(--erp-indigo)] text-white text-sm text-center px-6 py-2.5 min-h-10 rounded-xl font-medium border border-[var(--erp-indigo)] hover:opacity-90 transition-colors duration-200 cursor-pointer md:w-auto w-full'
                >
                    Save Changes
                </button>
            </div>
        </section>
    )
}

export default AddStudyMaterial
