import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import MaterialGatePassForm, {
    recordToFormData,
    validateMaterialGatePassForm,
} from './Components/MaterialGatePassForm'
import { getMaterialGatePassById, updateMaterialGatePass } from './materialGatePassData'

const EditMaterialGatePass = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const existingRecord = getMaterialGatePassById(id)
    const [formData, setFormData] = useState(() => (existingRecord ? recordToFormData(existingRecord) : null))
    const [errors, setErrors] = useState({})

    if (!existingRecord || !formData) {
        return (
            <section>
                <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-8 text-center text-[var(--erp-slate)]'>
                    Material gate pass not found.
                </div>
            </section>
        )
    }

    const handleSubmit = () => {
        const validationErrors = validateMaterialGatePassForm(formData)
        setErrors(validationErrors)
        if (Object.keys(validationErrors).length > 0) return

        updateMaterialGatePass(id, formData)
        navigate('/front-office/material-gate-pass-list')
    }

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 mb-6'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Edit Material Gate Pass</h2>
                <p className='text-sm text-[var(--erp-slate)] mt-1'>M.G.P. No. {existingRecord.mgpNo}</p>
            </div>

            <MaterialGatePassForm formData={formData} onChange={setFormData} errors={errors} isEdit />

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
                    Update Gate Pass
                </button>
            </div>
        </section>
    )
}

export default EditMaterialGatePass
