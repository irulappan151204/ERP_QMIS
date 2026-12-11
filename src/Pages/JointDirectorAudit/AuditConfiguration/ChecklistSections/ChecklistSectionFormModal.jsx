import React, { useEffect, useState } from 'react'
import { Save, X } from 'lucide-react'
import { DEFAULT_SECTION_FORM, TEMPLATE_OPTIONS } from './checklistSectionsData'

const inputClass =
    'text-sm border border-[var(--erp-line-strong)] rounded-xl px-3 py-2.5 w-full focus:outline-none focus:border-[var(--erp-indigo)]'

const selectClass =
    'text-sm border border-[var(--erp-line-strong)] rounded-xl px-3 py-2.5 w-full bg-white focus:outline-none focus:border-[var(--erp-indigo)]'

const Toggle = ({ enabled, onChange, ariaLabel }) => (
    <button
        type='button'
        role='switch'
        aria-checked={enabled}
        aria-label={ariaLabel}
        onClick={() => onChange(!enabled)}
        className={`relative w-[34px] h-[19px] rounded-full shrink-0 cursor-pointer transition-colors border ${
            enabled
                ? 'bg-[var(--erp-indigo)] border-[var(--erp-indigo)]'
                : 'bg-[var(--erp-canvas)] border-[var(--erp-line-strong)]'
        }`}
    >
        <span
            className={`absolute top-[2px] size-3.5 rounded-full bg-white transition-colors ${
                enabled ? 'left-[17px]' : 'left-[2px]'
            }`}
        />
    </button>
)

const ChecklistSectionFormModal = ({
    isOpen,
    mode = 'create',
    initialData,
    onClose,
    onSave,
}) => {
    const [form, setForm] = useState(DEFAULT_SECTION_FORM)
    const isViewMode = mode === 'view'

    useEffect(() => {
        if (isOpen) {
            setForm(initialData ? { ...initialData } : { ...DEFAULT_SECTION_FORM })
        }
    }, [isOpen, initialData])

    const updateField = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }))
    }

    if (!isOpen) return null

    const title = mode === 'edit' ? 'Edit Checklist Section' : mode === 'view' ? 'View Checklist Section' : 'Create Checklist Section'

    return (
        <div role='dialog' aria-modal='true' className='fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto'>
            <div className='absolute inset-0 bg-black/40' onClick={onClose} aria-hidden='true' />

            <div className='relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl'>
                <div className='flex items-center justify-between px-6 py-4 border-b border-[var(--erp-line)]'>
                    <h2 className='text-lg font-semibold text-[var(--erp-ink)]'>{title}</h2>
                    <button
                        type='button'
                        onClick={onClose}
                        className='text-[var(--erp-slate)] hover:text-[#DC2626] transition-colors cursor-pointer'
                        aria-label='Close modal'
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className='px-6 py-5'>
                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                        <div className='flex flex-col gap-y-2 sm:col-span-2'>
                            <label htmlFor='section-template' className='text-sm font-medium text-slate-600'>Template</label>
                            <select
                                id='section-template'
                                value={form.templateId}
                                onChange={(event) => updateField('templateId', event.target.value)}
                                disabled={isViewMode}
                                className={selectClass}
                            >
                                <option value=''>Select template</option>
                                {TEMPLATE_OPTIONS.map((template) => (
                                    <option key={template.id} value={template.id}>{template.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className='flex flex-col gap-y-2 sm:col-span-2'>
                            <label htmlFor='section-name' className='text-sm font-medium text-slate-600'>Section Name</label>
                            <input
                                id='section-name'
                                type='text'
                                value={form.sectionName}
                                onChange={(event) => updateField('sectionName', event.target.value)}
                                placeholder='e.g. Classroom'
                                disabled={isViewMode}
                                className={inputClass}
                            />
                        </div>
                        <div className='flex flex-col gap-y-2'>
                            <label htmlFor='section-order' className='text-sm font-medium text-slate-600'>Display Order</label>
                            <input
                                id='section-order'
                                type='text'
                                inputMode='numeric'
                                value={form.displayOrder}
                                onChange={(event) => updateField('displayOrder', event.target.value.replace(/[^\d]/g, ''))}
                                placeholder='1'
                                disabled={isViewMode}
                                className={inputClass}
                            />
                        </div>
                        <div className='flex flex-col gap-y-2'>
                            <label className='text-sm font-medium text-slate-600'>Active</label>
                            <div className='flex items-center gap-3 h-[42px]'>
                                {isViewMode ? (
                                    <span className={`text-sm font-medium ${form.active ? 'text-[#047857]' : 'text-[var(--erp-slate)]'}`}>
                                        {form.active ? 'Active' : 'Inactive'}
                                    </span>
                                ) : (
                                    <>
                                        <Toggle
                                            enabled={form.active}
                                            onChange={(value) => updateField('active', value)}
                                            ariaLabel='Section active status'
                                        />
                                        <span className='text-sm text-[var(--erp-slate)]'>{form.active ? 'Active' : 'Inactive'}</span>
                                    </>
                                )}
                            </div>
                        </div>
                        <div className='flex flex-col gap-y-2 sm:col-span-2'>
                            <label htmlFor='section-description' className='text-sm font-medium text-slate-600'>Description</label>
                            <textarea
                                id='section-description'
                                value={form.description}
                                onChange={(event) => updateField('description', event.target.value)}
                                placeholder='Describe what this checklist section covers'
                                rows={4}
                                disabled={isViewMode}
                                className={`${inputClass} resize-none`}
                            />
                        </div>
                    </div>
                </div>

                <div className='flex flex-col-reverse sm:flex-row sm:justify-end gap-3 px-6 py-4 border-t border-[var(--erp-line)] bg-[var(--erp-canvas)]'>
                    <button
                        type='button'
                        onClick={onClose}
                        className='sm:min-w-[120px] text-sm font-medium text-[var(--erp-slate)] border border-[var(--erp-line-strong)] bg-white px-5 py-2.5 rounded-md hover:bg-slate-50 transition-colors cursor-pointer'
                    >
                        {isViewMode ? 'Close' : 'Cancel'}
                    </button>
                    {!isViewMode && (
                        <button
                            type='button'
                            onClick={() => onSave(form)}
                            className='inline-flex items-center justify-center gap-2 sm:min-w-[140px] bg-[var(--erp-indigo)] text-white text-sm font-medium px-5 py-2.5 rounded-xl hover:bg-[var(--erp-indigo-strong)] transition-[width] cursor-pointer'
                        >
                            Save
                            <Save size={16} />
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ChecklistSectionFormModal
