import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import FuelExpenseForm from './Components/FuelExpenseForm'
import ServiceExpenseForm from './Components/ServiceExpenseForm'
import OtherExpenseForm from './Components/OtherExpenseForm'

const ADD_CONFIG = {
    fuel: {
        title: 'Fuel Management',
        Form: FuelExpenseForm,
    },
    service: {
        title: 'Service Expense Information',
        Form: ServiceExpenseForm,
    },
    other: {
        title: 'Other Expense Information',
        Form: OtherExpenseForm,
    },
}

const AddTransportExpense = () => {
    const { type } = useParams()
    const navigate = useNavigate()
    const config = ADD_CONFIG[type]
    const FormComponent = config?.Form

    const handleSave = () => {
        toast.success('Transport expense saved successfully')
        navigate('/transport-manager/transport-expenses')
    }

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                {!config ? (
                    <p className='text-[var(--erp-slate)] text-center py-8'>Invalid expense type.</p>
                ) : (
                    <>
                        <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>{config.title}</h2>
                        <FormComponent />
                    </>
                )}
            </div>

            <div className='flex sm:justify-end justify-center gap-x-4 mt-6'>
                <button
                    type='button'
                    onClick={() => navigate('/transport-manager/transport-expenses')}
                    className='bg-white text-[var(--erp-indigo)] text-sm text-center px-6 py-2.5 min-h-10 rounded-xl font-medium border border-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white hover:border-[var(--erp-indigo)] transition-colors duration-200 cursor-pointer md:w-auto w-full'
                >
                    Discard Changes
                </button>
                {config && (
                    <button
                        type='button'
                        onClick={handleSave}
                        className='bg-[var(--erp-indigo)] text-white text-sm text-center px-6 py-2.5 min-h-10 rounded-xl font-medium border border-[var(--erp-indigo)] hover:opacity-90 transition-colors duration-200 cursor-pointer md:w-auto w-full'
                    >
                        Save Changes
                    </button>
                )}
            </div>
        </section>
    )
}

export default AddTransportExpense
