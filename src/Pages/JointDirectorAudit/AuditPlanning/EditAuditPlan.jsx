import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import AuditPlanForm from './Components/AuditPlanForm'
import { getAuditPlanById } from './auditPlanningData'

const EditAuditPlan = () => {
    const navigate = useNavigate()
    const { id } = useParams()
    const plan = getAuditPlanById(id)

    const handleUpdate = () => {
        toast.success(`Audit plan ${plan?.id || ''} updated successfully`.trim())
        navigate('/joint-director-audit/audit-planning')
    }

    if (!plan) {
        return (
            <section className='space-y-6'>
                <button
                    type='button'
                    onClick={() => navigate('/joint-director-audit/audit-planning')}
                    className='inline-flex items-center gap-2 text-sm text-[var(--erp-indigo)] border border-[var(--erp-indigo)] rounded-xl px-4 py-2 hover:bg-[var(--erp-indigo)] hover:text-white transition-colors cursor-pointer'
                >
                    Back to list
                </button>
                <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-8 text-center text-[var(--erp-slate)]'>
                    Audit plan not found or could not be loaded.
                </div>
            </section>
        )
    }

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Edit Audit Plan</h2>
                <p className='text-sm text-[var(--erp-slate)] mt-1'>
                    Update audit plan <span className='font-medium text-[var(--erp-ink)]'>{plan.id}</span> — {plan.title}
                </p>
                <div className='lg:mt-8 mt-4'>
                    <AuditPlanForm initialData={plan} submitLabel='Update Changes' />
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
                    onClick={handleUpdate}
                    className='bg-[var(--erp-indigo)] text-white text-sm text-center px-6 py-2.5 min-h-10 rounded-xl font-medium border border-[var(--erp-indigo)] hover:opacity-90 transition-colors duration-200 cursor-pointer md:w-auto w-full'
                >
                    Update Changes
                </button>
            </div>
        </section>
    )
}

export default EditAuditPlan
