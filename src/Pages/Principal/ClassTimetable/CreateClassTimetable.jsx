import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ClassTimelineEditor from './Components/ClassTimelineEditor'
import {
    GRADES,
    ROUTE_BASE,
    SECTIONS,
    TERMS,
    addClassTimetable,
    defaultClassTimetableForm,
    generateTimetableId,
    validateTimetableConflicts,
} from './classTimetableData'

const inputClass =
    'text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full'

const selectClass =
    'text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full bg-white'

const CreateClassTimetable = () => {
    const navigate = useNavigate()
    const [form, setForm] = useState(() => ({
        ...defaultClassTimetableForm(),
        timetableId: generateTimetableId(),
    }))
    const [errors, setErrors] = useState([])

    const updateField = (key, value) => {
        setForm((current) => ({ ...current, [key]: value }))
    }

    const validate = () => {
        const nextErrors = []
        if (!form.className) nextErrors.push('Class is required.')
        if (!form.section) nextErrors.push('Section is required.')
        if (!form.academicYear) nextErrors.push('Academic year is required.')
        if (!form.timelines.some((row) => row.day && row.subject && row.startTime && row.endTime)) {
            nextErrors.push('Add at least one complete timeline row.')
        }

        const conflictCheck = validateTimetableConflicts({
            className: form.className,
            section: form.section,
            timelines: form.timelines,
        })
        if (conflictCheck.hasConflict) {
            nextErrors.push(...conflictCheck.errors)
        }

        setErrors(nextErrors)
        return nextErrors.length === 0
    }

    const handleSubmit = () => {
        if (!validate()) return
        addClassTimetable(form)
        navigate(ROUTE_BASE)
    }

    return (
        <section>
            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4 space-y-8'>
                <div>
                    <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>Create Class Timetable</h2>
                    <p className='text-sm text-[var(--erp-slate)] mt-1'>
                        Enter timetable details once, then add multiple period timelines using Add More.
                    </p>
                </div>

                {errors.length > 0 && (
                    <div className='rounded-lg border border-red-200 bg-red-50 p-4'>
                        <ul className='list-disc pl-5 text-sm text-red-600 space-y-1'>
                            {errors.map((error) => (
                                <li key={error}>{error}</li>
                            ))}
                        </ul>
                    </div>
                )}

                <div>
                    <h3 className='text-lg font-semibold text-[var(--erp-ink)] mb-4'>Timetable Information</h3>
                    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
                        <div className='flex flex-col gap-y-2'>
                            <label htmlFor='timetable-id' className='text-sm font-medium text-[var(--erp-ink)]'>Timetable ID:</label>
                            <input type='text' id='timetable-id' value={form.timetableId} readOnly className={inputClass} />
                        </div>
                        <div className='flex flex-col gap-y-2'>
                            <label htmlFor='class' className='text-sm font-medium text-[var(--erp-ink)]'>Class:</label>
                            <select id='class' value={form.className} onChange={(e) => updateField('className', e.target.value)} className={selectClass}>
                                <option value=''>Select class</option>
                                {GRADES.map((grade) => (
                                    <option key={grade} value={grade}>{grade}</option>
                                ))}
                            </select>
                        </div>
                        <div className='flex flex-col gap-y-2'>
                            <label htmlFor='section' className='text-sm font-medium text-[var(--erp-ink)]'>Section:</label>
                            <select id='section' value={form.section} onChange={(e) => updateField('section', e.target.value)} className={selectClass}>
                                <option value=''>Select section</option>
                                {SECTIONS.map((section) => (
                                    <option key={section} value={section}>{section}</option>
                                ))}
                            </select>
                        </div>
                        <div className='flex flex-col gap-y-2'>
                            <label htmlFor='academic-year' className='text-sm font-medium text-[var(--erp-ink)]'>Academic Year:</label>
                            <input
                                type='text'
                                id='academic-year'
                                value={form.academicYear}
                                onChange={(e) => updateField('academicYear', e.target.value)}
                                placeholder='2025-2026'
                                className={inputClass}
                            />
                        </div>
                        <div className='flex flex-col gap-y-2'>
                            <label htmlFor='term' className='text-sm font-medium text-[var(--erp-ink)]'>Term:</label>
                            <select id='term' value={form.term} onChange={(e) => updateField('term', e.target.value)} className={selectClass}>
                                <option value=''>Select term</option>
                                {TERMS.map((term) => (
                                    <option key={term} value={term}>{term}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                <ClassTimelineEditor
                    timelines={form.timelines}
                    onChange={(timelines) => updateField('timelines', timelines)}
                />
            </div>

            <div className='flex sm:justify-end justify-center gap-x-4 mt-6'>
                <button
                    type='button'
                    onClick={() => navigate(ROUTE_BASE)}
                    className='bg-white text-[var(--erp-indigo)] text-sm text-center px-6 py-2.5 min-h-10 rounded-xl font-medium border border-[var(--erp-indigo)] hover:bg-[var(--erp-indigo)] hover:text-white transition-colors duration-200 cursor-pointer md:w-auto w-full'
                >
                    Discard Changes
                </button>
                <button
                    type='button'
                    onClick={handleSubmit}
                    className='bg-[var(--erp-indigo)] text-white text-sm text-center px-6 py-2.5 min-h-10 rounded-xl font-medium border border-[var(--erp-indigo)] hover:opacity-90 transition-colors duration-200 cursor-pointer md:w-auto w-full'
                >
                    Submit for Approval
                </button>
            </div>
        </section>
    )
}

export default CreateClassTimetable
