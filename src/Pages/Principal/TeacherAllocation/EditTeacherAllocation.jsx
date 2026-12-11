import React, { useMemo, useState } from 'react'
import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import TeacherAllocationForm from './Components/TeacherAllocationForm'
import {
    ROUTE_BASE,
    createEmptyMappingRow,
    getAllocationByEmployeeId,
    getTeacherById,
    saveTeacherAllocation,
} from './teacherAllocationData'

const buildInitialValues = (allocation) => ({
    status: allocation.status === 'Not Allocated' ? 'Active' : allocation.status,
    classTeacher: allocation.classTeacher ?? { academicYear: '', className: '', section: '' },
    teachingClasses: [...allocation.teachingClasses],
    subjects: [...allocation.subjects],
    mappings: allocation.mappings.length ? allocation.mappings : [createEmptyMappingRow()],
})

const EditTeacherAllocation = () => {
    const { employeeId } = useParams()
    const navigate = useNavigate()
    const location = useLocation()
    const routeBase = location.pathname.startsWith('/admin') ? '/admin/academic/teacher-allocation' : ROUTE_BASE
    const teacher = getTeacherById(employeeId)
    const allocation = getAllocationByEmployeeId(employeeId)
    const [validationErrors, setValidationErrors] = useState([])
    const initialValues = useMemo(
        () => (allocation ? buildInitialValues(allocation) : null),
        [allocation],
    )

    if (!teacher || !allocation || allocation.status === 'Not Allocated') {
        return <Navigate to={routeBase} replace />
    }

    const handleSubmit = (values) => {
        const result = saveTeacherAllocation(employeeId, values)
        if (!result.success) {
            setValidationErrors(result.errors)
            return
        }
        navigate(routeBase)
    }

    return (
        <section className='space-y-6'>
            <div className='flex flex-wrap items-center gap-3'>
                <button
                    type='button'
                    onClick={() => navigate(routeBase)}
                    className='inline-flex items-center gap-2 text-sm text-[var(--erp-indigo)] border border-[var(--erp-indigo)] rounded-xl px-4 py-2 hover:bg-[var(--erp-indigo)] hover:text-white transition-colors cursor-pointer'
                >
                    <ArrowLeft size={18} />
                    Back to list
                </button>
            </div>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Edit Teacher Allocation</h2>
                <p className='text-sm text-[var(--erp-slate)] mt-1'>
                    Update allocation details for <span className='font-medium text-[var(--erp-ink)]'>{teacher.name}</span>.
                </p>
                <div className='lg:mt-8 mt-4'>
                    <TeacherAllocationForm
                        teacher={teacher}
                        initialValues={initialValues}
                        onSubmit={handleSubmit}
                        validationErrors={validationErrors}
                    />
                </div>
            </div>

            <div className='flex flex-wrap sm:justify-end justify-center gap-3'>
                <button
                    type='button'
                    onClick={() => navigate(ROUTE_BASE)}
                    className='bg-white text-[var(--erp-indigo)] text-sm px-8 py-2 rounded-xl border border-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white transition-colors duration-200 cursor-pointer'
                >
                    Cancel
                </button>
                <button
                    type='button'
                    onClick={() => navigate(0)}
                    className='bg-white text-[var(--erp-indigo)] text-sm px-8 py-2 rounded-xl border border-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white transition-colors duration-200 cursor-pointer'
                >
                    Reset
                </button>
                <button
                    type='submit'
                    form='teacher-allocation-form'
                    className='bg-[var(--erp-indigo)] text-white text-sm px-8 py-2 rounded-xl border border-[var(--erp-indigo)] hover:bg-[var(--erp-indigo-strong)] transition-colors duration-200 cursor-pointer'
                >
                    Save
                </button>
            </div>
        </section>
    )
}

export default EditTeacherAllocation
