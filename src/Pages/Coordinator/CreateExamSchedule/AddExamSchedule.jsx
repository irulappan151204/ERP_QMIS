import React from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import ExamScheduleForm from './Components/ExamScheduleForm'
import { addExamSchedule } from './createExamScheduleData'

const AddExamSchedule = () => {
    const navigate = useNavigate()

    const handleSave = (values) => {
        try {
            addExamSchedule(values)
            toast.success('Exam schedule created successfully!')
            navigate('/coordinator/examination/create-schedule')
        } catch (err) {
            toast.error('Failed to create exam schedule: ' + err.message)
        }
    }

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Create Exam Schedule Information</h2>
                <ExamScheduleForm onSubmit={handleSave} />
            </div>

            <div className='flex sm:justify-end justify-center gap-x-4 mt-6'>
                <button
                    type='button'
                    onClick={() => navigate('/coordinator/examination/create-schedule')}
                    className='bg-white text-[var(--erp-indigo)] text-sm text-center px-6 py-2.5 min-h-10 rounded-xl font-medium border border-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white hover:border-[var(--erp-indigo)] transition-colors duration-200 cursor-pointer md:w-auto w-full'
                >
                    Discard Changes
                </button>
                <button
                    type='submit'
                    form='exam-schedule-form'
                    className='bg-[var(--erp-indigo)] text-white text-sm text-center px-6 py-2.5 min-h-10 rounded-xl font-medium border border-[var(--erp-indigo)] hover:opacity-90 transition-colors duration-200 cursor-pointer md:w-auto w-full'
                >
                    Save Changes
                </button>
            </div>
        </section>
    )
}

export default AddExamSchedule
