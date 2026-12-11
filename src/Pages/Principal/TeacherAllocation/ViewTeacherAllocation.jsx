import React, { useMemo } from 'react'
import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import TeacherAllocationForm from './Components/TeacherAllocationForm'
import {
    ROUTE_BASE,
    createEmptyMappingRow,
    getAllocationByEmployeeId,
    getTeacherById,
} from './teacherAllocationData'

const ViewTeacherAllocation = () => {
    const { employeeId } = useParams()
    const navigate = useNavigate()
    const location = useLocation()
    const routeBase = location.pathname.startsWith('/admin') ? '/admin/academic/teacher-allocation' : ROUTE_BASE
    const teacher = getTeacherById(employeeId)
    const allocation = getAllocationByEmployeeId(employeeId)

    const initialValues = useMemo(() => {
        if (!allocation) return null
        return {
            status: allocation.status,
            classTeacher: allocation.classTeacher ?? { academicYear: '', className: '', section: '' },
            teachingClasses: allocation.teachingClasses,
            subjects: allocation.subjects,
            mappings: allocation.mappings.length ? allocation.mappings : [createEmptyMappingRow()],
        }
    }, [allocation])

    if (!teacher || !allocation || allocation.status === 'Not Allocated') {
        return <Navigate to={routeBase} replace />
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
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>View Teacher Allocation</h2>
                <p className='text-sm text-[var(--erp-slate)] mt-1'>
                    Complete allocation details for <span className='font-medium text-[var(--erp-ink)]'>{teacher.name}</span>.
                </p>
                <div className='lg:mt-8 mt-4'>
                    <TeacherAllocationForm
                        teacher={teacher}
                        initialValues={initialValues}
                        readOnly
                        onSubmit={() => {}}
                    />
                </div>
            </div>
        </section>
    )
}

export default ViewTeacherAllocation
