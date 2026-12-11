import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import ObservationForm from './Components/ObservationForm'
import { emptyObservationForm, createObservation } from './observationsData'
import EntryClosureGate from '../../../Common/demoDomain/EntryClosureGate'
import { entryBlocked } from '../../../Common/demoDomain/governance'

const CreateObservation = () => {
    const navigate = useNavigate()
    const [form, setForm] = useState(() => emptyObservationForm())

    const handleSubmit = (e) => {
        e.preventDefault()
        if (entryBlocked('Audit', 'Quality Auditor')) return
        const record = createObservation(form)
        navigate(`/quality-auditor/observations/view/${record.id}`)
    }

    return (
        <section className='space-y-6'>
            <button
                type='button'
                onClick={() => navigate('/quality-auditor/observations/open')}
                className='inline-flex items-center gap-2 text-sm text-[var(--erp-indigo)] border border-[var(--erp-indigo)] rounded-xl px-4 py-2 hover:bg-[var(--erp-indigo)] hover:text-white transition-colors cursor-pointer'
            >
                <ArrowLeft size={18} />
                Back to Open Observations
            </button>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <h1 className='text-xl font-semibold text-[var(--erp-ink)] mb-1'>Create Observation</h1>
                <p className='text-sm text-[var(--erp-slate)] mb-6'>
                    Raise a new observation when an audit process fails or non-compliance is identified.
                </p>
                <EntryClosureGate moduleName='Audit' actor='Quality Auditor' />
                <form onSubmit={handleSubmit}>
                    <ObservationForm form={form} onChange={setForm} />
                    <div className='flex justify-end gap-3 mt-6 pt-6 border-t border-[var(--erp-canvas)]'>
                        <button
                            type='button'
                            onClick={() => navigate('/quality-auditor/observations/open')}
                            className='bg-white text-[var(--erp-slate)] text-sm px-6 py-2.5 rounded-md border border-[var(--erp-line-strong)] hover:bg-[var(--erp-canvas)] cursor-pointer'
                        >
                            Cancel
                        </button>
                        <button
                            type='submit'
                            className='bg-[var(--erp-indigo)] text-white text-sm px-6 py-2.5 rounded-xl hover:bg-[var(--erp-indigo-strong)] cursor-pointer'
                        >
                            Create Observation
                        </button>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default CreateObservation
