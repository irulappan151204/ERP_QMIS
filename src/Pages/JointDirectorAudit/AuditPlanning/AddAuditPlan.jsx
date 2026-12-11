import React from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import AuditPlanForm from './Components/AuditPlanForm'

const AddAuditPlan = () => {
    const navigate = useNavigate()

    const handleSave = () => {
        toast.success('Audit plan created successfully')
        navigate('/joint-director-audit/audit-planning')
    }

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Add Audit Plan</h2>
                <p className='text-sm text-[var(--erp-slate)] mt-1'>Create and schedule a new audit for a target department.</p>
                <div className='lg:mt-8 mt-4'>
                    <AuditPlanForm submitLabel='Save Changes' />
                </div>
            </div>

            <div className='flex sm:justify-end justify-center gap-x-4 mt-6'>
                <button
                    type='button'
                    onClick={() => navigate('/joint-director-audit/audit-planning')}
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

export default AddAuditPlan
