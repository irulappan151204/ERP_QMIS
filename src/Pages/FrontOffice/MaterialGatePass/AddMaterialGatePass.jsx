import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import MaterialGatePassForm, {
    createInitialFormData,
    validateMaterialGatePassForm,
} from './Components/MaterialGatePassForm'
import { addMaterialGatePass } from './materialGatePassData'

const AddMaterialGatePass = () => {
    const navigate = useNavigate()
    const [formData, setFormData] = useState(createInitialFormData)
    const [errors, setErrors] = useState({})

    const handleSubmit = () => {
        const validationErrors = validateMaterialGatePassForm(formData)
        setErrors(validationErrors)
        if (Object.keys(validationErrors).length > 0) return

        addMaterialGatePass(formData)
        navigate('/front-office/material-gate-pass-list')
    }

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 mb-6'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Add Material Gate Pass</h2>
                <p className='text-sm text-[var(--erp-slate)] mt-1'>Create a new material gate pass entry. Select Returnable or Non-Returnable pass type.</p>
            </div>

            <MaterialGatePassForm formData={formData} onChange={setFormData} errors={errors} />

            <div className='flex sm:justify-end justify-center gap-x-4 mt-6'>
                <button
                    type='button'
                    onClick={() => navigate('/front-office/material-gate-pass-list')}
                    className='bg-white text-[var(--erp-indigo)] text-sm px-6 py-2.5 min-h-10 rounded-xl font-medium border border-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white transition-colors duration-200 cursor-pointer md:w-auto w-full'
                >
                    Discard Changes
                </button>
                <button
                    type='button'
                    onClick={handleSubmit}
                    className='bg-[var(--erp-indigo)] text-white text-sm px-6 py-2.5 min-h-10 rounded-xl font-medium border border-[var(--erp-indigo)] hover:opacity-90 transition-colors duration-200 cursor-pointer md:w-auto w-full'
                >
                    Save Gate Pass
                </button>
            </div>
        </section>
    )
}

export default AddMaterialGatePass
