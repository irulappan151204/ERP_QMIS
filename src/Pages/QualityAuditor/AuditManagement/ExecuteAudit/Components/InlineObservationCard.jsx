import React from 'react'
import { AlertTriangle, Save, Send } from 'lucide-react'
import EvidenceUploader from './EvidenceUploader'
import {
    OBSERVATION_PRIORITIES,
    ASSIGN_TO_EMPLOYEES,
    resolveReportTo,
    observationStatusBadgeColor,
} from '../executeAuditData'

const inputClass =
    'text-sm text-[var(--erp-ink)] border border-[#E0E0E0] rounded-lg px-3 py-2 w-full focus:border-[var(--erp-indigo)] outline-none'

const readOnlyClass =
    'text-sm text-[var(--erp-ink)] border border-[var(--erp-canvas)] bg-[var(--erp-canvas)] rounded-lg px-3 py-2 w-full'

const InlineObservationCard = ({ parameter, observation, auditReference, onChange, onSave, onSubmit }) => {
    const update = (field, value) => onChange({ ...observation, [field]: value })

    const handleAssignToChange = (value) => {
        onChange({
            ...observation,
            assignTo: value,
            reportTo: resolveReportTo(value),
        })
    }

    const canSubmit = observation.title?.trim() && observation.description?.trim() && observation.assignTo && observation.dueDate
    const displayStatus = observation.status || (observation.saved ? 'Pending Assignment' : 'Unsaved')
    const statusColor = observationStatusBadgeColor[observation.status] ?? 'bg-[var(--erp-canvas)] text-[var(--erp-slate)]'

    return (
        <div className='mt-3 rounded-xl border border-rose-200 border-l-4 border-l-rose-600 bg-rose-50/40 p-4 animate-in fade-in duration-300'>
            <div className='flex flex-wrap items-center justify-between gap-2 mb-4'>
                <div className='flex items-center gap-2'>
                    <AlertTriangle size={16} className='text-[#DC2626]' />
                    <span className='text-sm font-semibold text-[#DC2626]'>Observation Details</span>
                </div>
                {observation.saved && (
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${statusColor}`}>
                        {displayStatus}
                    </span>
                )}
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-3'>
                <div className='sm:col-span-2 lg:col-span-3'>
                    <label className='text-xs font-medium text-slate-600 mb-1 block'>
                        Observation Title <span className='text-[#DC2626]'>*</span>
                    </label>
                    <input
                        type='text'
                        value={observation.title}
                        onChange={(e) => update('title', e.target.value)}
                        placeholder={`e.g. ${parameter.label}`}
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className='text-xs font-medium text-slate-600 mb-1 block'>Priority</label>
                    <select value={observation.priority} onChange={(e) => update('priority', e.target.value)} className={inputClass}>
                        {OBSERVATION_PRIORITIES.map((p) => (
                            <option key={p} value={p}>{p}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className='text-xs font-medium text-slate-600 mb-1 block'>
                        Assign To <span className='text-[#DC2626]'>*</span>
                    </label>
                    <select value={observation.assignTo} onChange={(e) => handleAssignToChange(e.target.value)} className={inputClass}>
                        <option value=''>Select employee</option>
                        {ASSIGN_TO_EMPLOYEES.map((option) => (
                            <option key={option} value={option}>{option}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className='text-xs font-medium text-slate-600 mb-1 block'>Report To</label>
                    <input
                        type='text'
                        readOnly
                        value={observation.reportTo || (observation.assignTo ? '—' : '')}
                        placeholder={observation.assignTo ? '—' : 'Auto-filled when Assign To is selected'}
                        className={readOnlyClass}
                    />
                </div>
                <div>
                    <label htmlFor={`finding-due-${parameter.id}`} className='text-xs font-medium text-slate-600 mb-1 block'>Due date <span className='text-[#DC2626]'>*</span></label>
                    <input id={`finding-due-${parameter.id}`} type='date' value={observation.dueDate || ''} onChange={(event) => update('dueDate', event.target.value)} className={inputClass} />
                </div>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-3 p-3 rounded-lg bg-white/60 border border-[var(--erp-canvas)]'>
                <div>
                    <label className='text-xs font-medium text-slate-600 mb-1 block'>Observation Number</label>
                    <input
                        type='text'
                        readOnly
                        value={observation.observationNumber}
                        placeholder='Auto-generated on save'
                        className={readOnlyClass}
                    />
                </div>
                <div>
                    <label className='text-xs font-medium text-slate-600 mb-1 block'>Audit Reference</label>
                    <input
                        type='text'
                        readOnly
                        value={observation.auditReference || auditReference}
                        className={readOnlyClass}
                    />
                </div>
                <div>
                    <label className='text-xs font-medium text-slate-600 mb-1 block'>Assigned Date</label>
                    <input
                        type='text'
                        readOnly
                        value={observation.assignedDate}
                        placeholder='Set on submit'
                        className={readOnlyClass}
                    />
                </div>
            </div>

            <div className='mb-3'>
                <label className='text-xs font-medium text-slate-600 mb-1 block'>Description <span className='text-[#DC2626]'>*</span></label>
                <textarea
                    value={observation.description}
                    onChange={(e) => update('description', e.target.value)}
                    placeholder={`Describe the quality concern for "${parameter.label}"...`}
                    className={`${inputClass} min-h-[72px] resize-y`}
                />
            </div>

            <div className='mb-4'>
                <label className='text-xs font-medium text-slate-600 mb-1 block'>Evidence</label>
                <EvidenceUploader
                    evidence={observation.evidence}
                    onChange={(next) => update('evidence', next)}
                />
            </div>

            <div className='flex flex-col sm:flex-row sm:items-center sm:justify-end gap-2 pt-3 border-t border-[#FF000015]'>
                <button
                    type='button'
                    onClick={onSave}
                    className='inline-flex items-center justify-center gap-2 bg-white text-[var(--erp-indigo)] border border-[var(--erp-indigo)] text-sm px-5 py-2 rounded-lg hover:bg-[var(--erp-indigo)] hover:text-white transition-colors cursor-pointer'
                >
                    <Save size={16} />
                    Save Observation
                </button>
                <button
                    type='button'
                    onClick={onSubmit}
                    disabled={!canSubmit || observation.submitted}
                    className='inline-flex items-center justify-center gap-2 bg-[var(--erp-indigo)] text-white text-sm px-5 py-2 rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer'
                >
                    <Send size={16} />
                    {observation.submitted ? 'Submitted' : 'Submit Observation'}
                </button>
            </div>
        </div>
    )
}

export default InlineObservationCard
