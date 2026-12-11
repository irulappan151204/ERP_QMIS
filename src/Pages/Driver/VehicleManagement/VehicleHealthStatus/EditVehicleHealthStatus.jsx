import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import VehicleHealthStatusForm from './Components/VehicleHealthStatusForm'
import { getHealthStatusById } from './vehicleHealthStatusData'

const EditVehicleHealthStatus = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const record = getHealthStatusById(id)

    if (!record) {
        return (
            <section className='space-y-6'>
                <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-8 text-center text-[var(--erp-slate)]'>
                    Vehicle health status record not found.
                </div>
            </section>
        )
    }

    return (
        <section className='space-y-6'>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 md:p-6'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Vehicle Health Status Information</h2>
                <VehicleHealthStatusForm record={record} />
            </div>

            <div className='flex sm:justify-end justify-center gap-x-4'>
                <button
                    type='button'
                    onClick={() => navigate('/driver/vehicle-management/vehicle-health-status')}
                    className='bg-white text-[var(--erp-indigo)] text-sm text-center px-6 py-2.5 min-h-10 rounded-xl font-medium border border-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white transition-colors cursor-pointer md:w-auto w-full'
                >
                    Discard Changes
                </button>
                <button
                    type='button'
                    onClick={() => navigate('/driver/vehicle-management/vehicle-health-status')}
                    className='bg-[var(--erp-indigo)] text-white text-sm text-center px-6 py-2.5 min-h-10 rounded-xl font-medium border border-[var(--erp-indigo)] hover:opacity-90 transition-colors cursor-pointer md:w-auto w-full'
                >
                    Save Changes
                </button>
            </div>
        </section>
    )
}

export default EditVehicleHealthStatus
