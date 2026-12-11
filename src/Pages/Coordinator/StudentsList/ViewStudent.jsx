import React from 'react'
import { useNavigate, useParams, NavLink } from 'react-router-dom'
import { ArrowLeft, ChevronRight } from 'lucide-react'
import { getStudentById } from './studentsListData'
import StudentAttendanceDetails from './Components/StudentAttendanceDetails'
import StudentResultDetails from './Components/StudentResultDetails'

const Field = ({ label, value }) => (
    <div className='flex flex-col gap-y-1'>
        <span className='text-base font-medium text-slate-600'>{label}</span>
        <span className='text-sm text-[var(--erp-ink)] whitespace-pre-wrap wrap-break-word'>
            {value || '—'}
        </span>
    </div>
)

const ViewStudent = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const student = getStudentById(id)

    return (
        <section className='space-y-6'>
            <div className='flex flex-wrap items-center justify-between gap-3'>
                <button
                    type='button'
                    onClick={() => navigate('/coordinator/user-management/students-list')}
                    className='inline-flex items-center gap-2 text-sm text-[var(--erp-indigo)] border border-[var(--erp-indigo)] rounded-xl px-4 py-2 hover:bg-[var(--erp-indigo)] hover:text-white transition-colors cursor-pointer'
                >
                    <ArrowLeft size={18} />
                    Back to list
                </button>
                <NavLink
                    to={`/coordinator/user-management/students-list/view/${id}/full`}
                    className='inline-flex items-center gap-2 text-sm bg-[var(--erp-indigo)] text-white rounded-xl px-4 py-2 hover:bg-[var(--erp-indigo-strong)] transition-colors font-semibold cursor-pointer shadow-xs'
                >
                    <Eye size={16} />
                    View Full Profile & Parent Details
                </NavLink>
            </div>

            {!student ? (
                <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-8 text-center text-[var(--erp-slate)]'>
                    Student record not found or could not be loaded.
                </div>
            ) : (
                <>
                    <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                        <div className='flex flex-wrap items-start gap-4 mb-6'>
                            <img src={student.profile} alt={student.name} className='w-16 h-16 rounded-full object-cover' />
                            <div>
                                <h1 className='text-2xl font-semibold text-[var(--erp-ink)]'>{student.name}</h1>
                                <p className='text-sm text-[var(--erp-slate)] mt-1'>
                                    {student.admissionNumber} · Class {student.classSection}
                                </p>
                            </div>
                        </div>

                        <h2 className='text-xl font-semibold text-[var(--erp-ink)] mb-6'>Personal Information</h2>
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                            <Field label='Full Name' value={student.name} />
                            <Field label='Email address' value={student.email} />
                            <Field label='Mobile Number' value={student.mobileNumber} />
                            <Field label='Class & Section' value={student.classSection} />
                            <Field label='Roll Number' value={student.rollNumber} />
                            <Field label='Admission Number' value={student.admissionNumber} />
                            <Field label='Date Of Birth' value={student.dateOfBirth} />
                        </div>

                        <NavLink
                            to={`/coordinator/user-management/students-list/view/${id}/full`}
                            className='inline-flex items-center gap-2 mt-6 text-sm font-medium text-[var(--erp-indigo)] hover:opacity-80 transition-opacity'
                        >
                            View more
                            <ChevronRight size={16} />
                        </NavLink>
                    </div>

                    <div>
                        <h2 className='text-xl font-semibold text-[var(--erp-ink)] mb-4'>Attendance Information</h2>
                        <StudentAttendanceDetails />
                    </div>

                    <div>
                        <h2 className='text-xl font-semibold text-[var(--erp-ink)] mb-4'>Results</h2>
                        <StudentResultDetails />
                    </div>
                </>
            )}
        </section>
    )
}

export default ViewStudent
