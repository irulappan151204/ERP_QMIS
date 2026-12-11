import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import HostelGatePassForm from './Components/HostelGatePassForm'
import {
    DEFAULT_HOSTEL_GATE_PASS_FORM,
    addHostelGatePass,
    formatGatePassDate,
    validateHostelGatePassForm,
} from './hostelGatePassData'

const AddHostelGatePass = () => {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        ...DEFAULT_HOSTEL_GATE_PASS_FORM,
        outDate: formatGatePassDate(new Date()),
        returnDate: formatGatePassDate(new Date()),
    })
    const [errors, setErrors] = useState({})

    const handleSave = () => {
        const validationErrors = validateHostelGatePassForm(formData)
        setErrors(validationErrors)
        if (Object.keys(validationErrors).length > 0) return

        const result = addHostelGatePass(formData)
        if (!result.success) {
            toast.error(result.message)
            return
        }

        toast.success('Hostel gate pass saved successfully.')
        navigate('/front-office/hostel-gate-pass-list')
    }

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Hostel Gate Pass Information</h2>
                <p className='text-sm text-[var(--erp-slate)] mt-1'>
                    Search and select an enrolled student to auto-fill their details.
                </p>
                <HostelGatePassForm formData={formData} onChange={setFormData} errors={errors} />
            </div>

            <div className='flex sm:justify-end justify-center gap-x-4 mt-6'>
                <button
                    type='button'
                    onClick={() => navigate('/front-office/hostel-gate-pass-list')}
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

export default AddHostelGatePass
