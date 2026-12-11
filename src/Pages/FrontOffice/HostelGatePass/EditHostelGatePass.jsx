import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import HostelGatePassForm from './Components/HostelGatePassForm'
import {
    getHostelGatePassById,
    toHostelGatePassFormState,
    updateHostelGatePass,
    validateHostelGatePassForm,
} from './hostelGatePassData'

const EditHostelGatePass = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [formData, setFormData] = useState(null)
    const [errors, setErrors] = useState({})
    const [notFound, setNotFound] = useState(false)

    useEffect(() => {
        const record = getHostelGatePassById(id)
        if (!record) {
            setNotFound(true)
            return
        }
        setNotFound(false)
        setFormData(toHostelGatePassFormState(record))
    }, [id])

    const handleSave = () => {
        const validationErrors = validateHostelGatePassForm(formData)
        setErrors(validationErrors)
        if (Object.keys(validationErrors).length > 0) return

        const result = updateHostelGatePass(id, formData)
        if (!result.success) {
            toast.error(result.message)
            return
        }

        toast.success('Hostel gate pass updated successfully.')
        navigate('/front-office/hostel-gate-pass-list')
    }

    if (notFound) {
        return (
            <section className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-8 text-center'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Gate pass not found</h2>
                <button
                    type='button'
                    onClick={() => navigate('/front-office/hostel-gate-pass-list')}
                    className='mt-4 text-[var(--erp-indigo)] hover:underline cursor-pointer'
                >
                    Back to list
                </button>
            </section>
        )
    }

    if (!formData) return null

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Edit Hostel Gate Pass</h2>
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
                    Update Gate Pass
                </button>
            </div>
        </section>
    )
}

export default EditHostelGatePass
