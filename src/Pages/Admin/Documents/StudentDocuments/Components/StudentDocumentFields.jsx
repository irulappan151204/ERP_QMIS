import React from 'react'
import DocumentFileUpload from '../../EmployeeDocuments/Components/DocumentFileUpload'
import { documentStatusColor } from '../studentDocumentsData'

const StudentDocumentFields = ({ slots, onChange, statusReadOnly = false, readOnly = false }) => {
    const readOnlyFieldClass =
        'text-sm font-normal text-[var(--erp-slate)] border border-[var(--erp-line-strong)] rounded-md px-2 py-3 w-full bg-[var(--erp-canvas)]'

    const updateSlot = (typeId, patch) => {
        onChange?.(slots.map((slot) => (slot.typeId === typeId ? { ...slot, ...patch } : slot)))
    }

    if (readOnly) {
        return (
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-6 mt-2'>
                {slots.map((slot) => (
                    <div key={slot.typeId} className='flex flex-col gap-y-2'>
                        <label className='text-sm font-medium text-[var(--erp-ink)]'>{slot.label}</label>
                        <div
                            className={`text-sm font-semibold border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full bg-[var(--erp-canvas)] ${documentStatusColor[slot.status] || 'text-[var(--erp-slate)]'}`}
                        >
                            {slot.status}
                        </div>
                        <div className={readOnlyFieldClass}>
                            {slot.fileName?.trim() ? slot.fileName : '—'}
                        </div>
                    </div>
                ))}
            </div>
        )
    }

    return (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-6 mt-2'>
            {slots.map((slot) => (
                <div key={slot.typeId} className='flex flex-col gap-y-2'>
                    <label className='text-sm font-medium text-[var(--erp-ink)]'>{slot.label}</label>
                    {statusReadOnly ? (
                        <div className='flex flex-col gap-1 mb-1'>
                            <div
                                className={`text-sm font-semibold border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full bg-[var(--erp-canvas)] ${documentStatusColor[slot.status] || 'text-[var(--erp-slate)]'}`}
                            >
                                {slot.status}
                            </div>
                            <p className='text-xs text-[var(--erp-slate)]'>
                                System-controlled — updates automatically on submit
                            </p>
                        </div>
                    ) : (
                        <select
                            value={slot.status}
                            onChange={(e) => updateSlot(slot.typeId, { status: e.target.value })}
                            className='text-sm font-normal text-[var(--erp-ink)] border border-[var(--erp-line-strong)] rounded-md px-2 py-2 w-full mb-1'
                        >
                            <option value='Pending'>Pending</option>
                            <option value='Submitted'>Submitted</option>
                        </select>
                    )}
                    <DocumentFileUpload
                        fileName={slot.fileName}
                        onChange={(fileName) => updateSlot(slot.typeId, { fileName })}
                    />
                </div>
            ))}
        </div>
    )
}

export default StudentDocumentFields
