import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import EscalationForm from './Components/EscalationForm'
import { emptyEscalationForm, createEscalation } from './escalationsData'

const CreateEscalation = () => {
    const navigate = useNavigate()
    const [form, setForm] = useState(() => emptyEscalationForm())

    const handleSubmit = (e) => {
        e.preventDefault()
        const record = createEscalation(form)
        navigate(`/quality-auditor/corrective-actions/escalations/view/${record.id}`)
    }

    return (
        <section className='space-y-6'>
            <button
                type='button'
                onClick={() => navigate('/quality-auditor/corrective-actions/escalations')}
                className='inline-flex items-center gap-2 text-sm text-[var(--erp-indigo)] border border-[var(--erp-indigo)] rounded-xl px-4 py-2 hover:bg-[var(--erp-indigo)] hover:text-white transition-colors cursor-pointer'
            >
                <ArrowLeft size={18} />
                Back to Escalations
            </button>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <h1 className='text-xl font-semibold text-[var(--erp-ink)] mb-1'>Escalate Observation</h1>
                <p className='text-sm text-[var(--erp-slate)] mb-6'>
                    Escalate an unresolved observation to the appropriate authority for corrective action.
                </p>
                <form onSubmit={handleSubmit}>
                    <EscalationForm form={form} onChange={setForm} />
                    <div className='flex justify-end gap-3 mt-6 pt-6 border-t border-[var(--erp-canvas)]'>
                        <button
                            type='button'
                            onClick={() => navigate('/quality-auditor/corrective-actions/escalations')}
                            className='bg-white text-[var(--erp-slate)] text-sm px-6 py-2.5 rounded-md border border-[var(--erp-line-strong)] hover:bg-[var(--erp-canvas)] cursor-pointer'
                        >
                            Cancel
                        </button>
                        <button
                            type='submit'
                            className='bg-[var(--erp-indigo)] text-white text-sm px-6 py-2.5 rounded-xl hover:bg-[var(--erp-indigo-strong)] cursor-pointer'
                        >
                            Submit Escalation
                        </button>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default CreateEscalation
