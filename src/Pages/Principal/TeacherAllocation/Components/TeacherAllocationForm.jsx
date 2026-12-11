import React, { useEffect, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import {
    ACADEMIC_YEARS,
    GRADES,
    SECTIONS,
    SUBJECTS,
    ALLOCATION_STATUSES,
    createEmptyMappingRow,
    defaultAllocationForm,
} from '../teacherAllocationData'

const inputClass =
    'text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full bg-white'

const selectClass =
    'text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full bg-white'

const readOnlyClass =
    'text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line)] rounded-md px-2 py-3 w-full bg-[var(--erp-canvas)]'

const Field = ({ label, value }) => (
    <div className='flex flex-col gap-y-2'>
        <span className='text-base font-medium text-slate-600'>{label}</span>
        <span className={readOnlyClass}>{value || '—'}</span>
    </div>
)

const TeacherAllocationForm = ({
    teacher,
    initialValues,
    onSubmit,
    formId = 'teacher-allocation-form',
    readOnly = false,
    validationErrors = [],
    showDepartmentDesignation = true,
    showStatus = true,
}) => {
    const [formState, setFormState] = useState(() => initialValues ?? defaultAllocationForm())

    useEffect(() => {
        setFormState(initialValues ?? defaultAllocationForm())
    }, [initialValues])

    const updateField = (key, value) => {
        setFormState((current) => ({ ...current, [key]: value }))
    }

    const updateClassTeacher = (key, value) => {
        setFormState((current) => ({
            ...current,
            classTeacher: { ...current.classTeacher, [key]: value },
        }))
    }

    const toggleArrayValue = (key, value) => {
        setFormState((current) => {
            const list = current[key].includes(value)
                ? current[key].filter((item) => item !== value)
                : [...current[key], value]
            return { ...current, [key]: list }
        })
    }

    const updateMapping = (index, key, value) => {
        setFormState((current) => ({
            ...current,
            mappings: current.mappings.map((row, rowIndex) =>
                rowIndex === index ? { ...row, [key]: value } : row,
            ),
        }))
    }

    const addMappingRow = () => {
        setFormState((current) => ({
            ...current,
            mappings: [...current.mappings, createEmptyMappingRow()],
        }))
    }

    const removeMappingRow = (index) => {
        setFormState((current) => ({
            ...current,
            mappings: current.mappings.filter((_, rowIndex) => rowIndex !== index),
        }))
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        if (readOnly) return
        onSubmit(formState)
    }

    return (
        <form id={formId} onSubmit={handleSubmit} className='space-y-8'>
            <div>
                <h3 className='text-lg font-semibold text-[var(--erp-ink)] mb-4'>Teacher Information</h3>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                    <Field label='Employee ID' value={teacher.employeeId} />
                    <Field label='Teacher Name' value={teacher.name} />
                    {showDepartmentDesignation && (
                        <>
                            <Field label='Department' value={teacher.department} />
                            <Field label='Designation' value={teacher.designation} />
                        </>
                    )}
                    <Field label='Qualification' value={teacher.qualification} />
                    <Field label='Joining Date' value={teacher.joiningDate} />
                </div>
            </div>

            {validationErrors.length > 0 && (
                <div className='rounded-lg border border-red-200 bg-red-50 p-4'>
                    <p className='text-sm font-medium text-red-700 mb-2'>Please fix the following:</p>
                    <ul className='list-disc pl-5 text-sm text-red-600 space-y-1'>
                        {validationErrors.map((error) => (
                            <li key={error}>{error}</li>
                        ))}
                    </ul>
                </div>
            )}

            <div>
                <h3 className='text-lg font-semibold text-[var(--erp-ink)] mb-4'>Class Teacher Assignment</h3>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                    <div className='flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-[var(--erp-ink)]'>Academic Year</label>
                        {readOnly ? (
                            <span className={readOnlyClass}>{formState.classTeacher?.academicYear || '—'}</span>
                        ) : (
                            <select
                                value={formState.classTeacher?.academicYear ?? ''}
                                onChange={(e) => updateClassTeacher('academicYear', e.target.value)}
                                className={selectClass}
                            >
                                {ACADEMIC_YEARS.map((year) => (
                                    <option key={year} value={year}>{year}</option>
                                ))}
                            </select>
                        )}
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-[var(--erp-ink)]'>Class</label>
                        {readOnly ? (
                            <span className={readOnlyClass}>{formState.classTeacher?.className || '—'}</span>
                        ) : (
                            <select
                                value={formState.classTeacher?.className ?? ''}
                                onChange={(e) => updateClassTeacher('className', e.target.value)}
                                className={selectClass}
                            >
                                <option value=''>--Select--</option>
                                {GRADES.map((grade) => (
                                    <option key={grade} value={grade}>{grade}</option>
                                ))}
                            </select>
                        )}
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-[var(--erp-ink)]'>Section</label>
                        {readOnly ? (
                            <span className={readOnlyClass}>{formState.classTeacher?.section || '—'}</span>
                        ) : (
                            <select
                                value={formState.classTeacher?.section ?? ''}
                                onChange={(e) => updateClassTeacher('section', e.target.value)}
                                className={selectClass}
                            >
                                <option value=''>--Select--</option>
                                {SECTIONS.map((section) => (
                                    <option key={section} value={section}>{section}</option>
                                ))}
                            </select>
                        )}
                    </div>
                </div>
            </div>

            <div>
                <h3 className='text-lg font-semibold text-[var(--erp-ink)] mb-4'>Teaching Class Allocation</h3>
                <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3'>
                    {GRADES.map((grade) => (
                        <label
                            key={grade}
                            className={`flex items-center gap-2 rounded-md border px-3 py-2 text-sm ${
                                formState.teachingClasses.includes(grade)
                                    ? 'border-[var(--erp-indigo)] bg-[#EEF2FF] text-[var(--erp-indigo)]'
                                    : 'border-[var(--erp-line-strong)] text-[var(--erp-slate)]'
                            } ${readOnly ? 'cursor-default' : 'cursor-pointer'}`}
                        >
                            <input
                                type='checkbox'
                                checked={formState.teachingClasses.includes(grade)}
                                disabled={readOnly}
                                onChange={() => toggleArrayValue('teachingClasses', grade)}
                                className='accent-[var(--erp-indigo)]'
                            />
                            {grade}
                        </label>
                    ))}
                </div>
            </div>

            <div>
                <h3 className='text-lg font-semibold text-[var(--erp-ink)] mb-4'>Subject Allocation</h3>
                <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3'>
                    {SUBJECTS.map((subject) => (
                        <label
                            key={subject}
                            className={`flex items-center gap-2 rounded-md border px-3 py-2 text-sm ${
                                formState.subjects.includes(subject)
                                    ? 'border-[var(--erp-indigo)] bg-[#EEF2FF] text-[var(--erp-indigo)]'
                                    : 'border-[var(--erp-line-strong)] text-[var(--erp-slate)]'
                            } ${readOnly ? 'cursor-default' : 'cursor-pointer'}`}
                        >
                            <input
                                type='checkbox'
                                checked={formState.subjects.includes(subject)}
                                disabled={readOnly}
                                onChange={() => toggleArrayValue('subjects', subject)}
                                className='accent-[var(--erp-indigo)]'
                            />
                            {subject}
                        </label>
                    ))}
                </div>
            </div>

            <div>
                <div className='flex justify-between items-center mb-4'>
                    <h3 className='text-lg font-semibold text-[var(--erp-ink)]'>Class–Subject Mapping</h3>
                    {!readOnly && (
                        <button
                            type='button'
                            onClick={addMappingRow}
                            className='inline-flex items-center gap-2 text-sm text-[var(--erp-indigo)] border border-[var(--erp-indigo)] rounded-xl px-3 py-2 hover:bg-[var(--erp-indigo)] hover:text-white transition-colors cursor-pointer'
                        >
                            <Plus size={16} />
                            Add More
                        </button>
                    )}
                </div>
                <div className='overflow-x-auto'>
                    <table className='w-full text-sm text-left tabular-nums'>
                        <thead className='text-xs bg-[var(--erp-canvas)] whitespace-nowrap rounded-lg'>
                            <tr>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-s-lg'>Class</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Section</th>
                                <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase'>Subject</th>
                                {!readOnly && (
                                    <th className='px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase rounded-e-lg'>Action</th>
                                )}
                            </tr>
                        </thead>
                        <tbody>
                            {formState.mappings.map((row, index) => (
                                <tr key={row.id} className='border-b border-[var(--erp-line)]'>
                                    <td className='px-2 py-3'>
                                        {readOnly ? (
                                            row.className || '—'
                                        ) : (
                                            <select
                                                value={row.className}
                                                onChange={(e) => updateMapping(index, 'className', e.target.value)}
                                                className={selectClass}
                                            >
                                                <option value=''>--Select--</option>
                                                {GRADES.map((grade) => (
                                                    <option key={grade} value={grade}>{grade}</option>
                                                ))}
                                            </select>
                                        )}
                                    </td>
                                    <td className='px-2 py-3'>
                                        {readOnly ? (
                                            row.section || '—'
                                        ) : (
                                            <select
                                                value={row.section}
                                                onChange={(e) => updateMapping(index, 'section', e.target.value)}
                                                className={selectClass}
                                            >
                                                <option value=''>--Select--</option>
                                                {SECTIONS.map((section) => (
                                                    <option key={section} value={section}>{section}</option>
                                                ))}
                                            </select>
                                        )}
                                    </td>
                                    <td className='px-2 py-3'>
                                        {readOnly ? (
                                            row.subject || '—'
                                        ) : (
                                            <select
                                                value={row.subject}
                                                onChange={(e) => updateMapping(index, 'subject', e.target.value)}
                                                className={selectClass}
                                            >
                                                <option value=''>--Select--</option>
                                                {SUBJECTS.map((subject) => (
                                                    <option key={subject} value={subject}>{subject}</option>
                                                ))}
                                            </select>
                                        )}
                                    </td>
                                    {!readOnly && (
                                        <td className='px-2 py-3'>
                                            <button
                                                type='button'
                                                onClick={() => removeMappingRow(index)}
                                                disabled={formState.mappings.length === 1}
                                                className='inline-flex items-center gap-1 text-sm text-red-600 hover:text-red-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed'
                                            >
                                                <Trash2 size={14} />
                                                Remove
                                            </button>
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {showStatus && (
                <div>
                    <h3 className='text-lg font-semibold text-[var(--erp-ink)] mb-4'>Status</h3>
                    {readOnly ? (
                        <span className={readOnlyClass}>{formState.status}</span>
                    ) : (
                        <select
                            value={formState.status}
                            onChange={(e) => updateField('status', e.target.value)}
                            className={`${selectClass} max-w-xs`}
                        >
                            {ALLOCATION_STATUSES.filter((item) => item !== 'Not Allocated').map((status) => (
                                <option key={status} value={status}>{status}</option>
                            ))}
                        </select>
                    )}
                </div>
            )}
        </form>
    )
}

export default TeacherAllocationForm
