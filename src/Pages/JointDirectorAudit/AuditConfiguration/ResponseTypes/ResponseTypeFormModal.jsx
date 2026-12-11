import React, { useEffect, useState } from 'react'
import { Save, X } from 'lucide-react'
import { DEFAULT_RESPONSE_TYPE_FORM } from './responseTypesData'

const inputClass =
    'text-sm border border-[var(--erp-line-strong)] rounded-xl px-3 py-2.5 w-full focus:outline-none focus:border-[var(--erp-indigo)]'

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

const ResponseTypeFormModal = ({
    isOpen,
    mode = 'create',
    initialData,
    onClose,
    onSave,
}) => {
    const [form, setForm] = useState(DEFAULT_RESPONSE_TYPE_FORM)
    const isViewMode = mode === 'view'

    useEffect(() => {
        if (isOpen) {
            setForm(initialData ? { ...initialData } : { ...DEFAULT_RESPONSE_TYPE_FORM })
        }
    }, [isOpen, initialData])

    const updateField = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }))
    }

    if (!isOpen) return null

    const title = mode === 'edit' ? 'Edit Response Type' : mode === 'view' ? 'View Response Type' : 'Create Response Type'

    return (
        <div role='dialog' aria-modal='true' className='fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto'>
            <div className='absolute inset-0 bg-black/40' onClick={onClose} aria-hidden='true' />

            <div className='relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl'>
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

                <div className='px-6 py-5 space-y-4'>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor='response-type-name' className='text-sm font-medium text-slate-600'>Type</label>
                        <input
                            id='response-type-name'
                            type='text'
                            value={form.type}
                            onChange={(event) => updateField('type', event.target.value)}
                            placeholder='e.g. Yes / No'
                            disabled={isViewMode}
                            className={inputClass}
                        />
                    </div>
                    <div className='flex flex-col gap-y-2'>
                        <label htmlFor='response-type-description' className='text-sm font-medium text-slate-600'>Description</label>
                        <textarea
                            id='response-type-description'
                            value={form.description}
                            onChange={(event) => updateField('description', event.target.value)}
                            placeholder='Describe how this response type is used'
                            rows={4}
                            disabled={isViewMode}
                            className={`${inputClass} resize-none`}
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
                                        ariaLabel='Response type active status'
                                    />
                                    <span className='text-sm text-[var(--erp-slate)]'>{form.active ? 'Active' : 'Inactive'}</span>
                                </>
                            )}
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

export default ResponseTypeFormModal
