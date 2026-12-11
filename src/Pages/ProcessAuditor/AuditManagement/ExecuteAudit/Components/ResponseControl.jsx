import React from 'react'
import { CHECKLIST_RESPONSE_OPTIONS } from '../executeAuditData'

const ResponseControl = ({ parameter, value, onChange }) => {
    const update = (response) => onChange({ ...value, response })

    return (
        <div className='flex flex-wrap gap-4' role='radiogroup' aria-label={`Response for ${parameter.label}`}>
            {CHECKLIST_RESPONSE_OPTIONS.map((option) => (
                <label key={option} className='inline-flex items-center gap-2 cursor-pointer group'>
                    <input
                        type='radio'
                        name={`${parameter.id}-response`}
                        value={option}
                        checked={value.response === option}
                        onChange={() => update(option)}
                        className='size-4 accent-[var(--erp-indigo)]'
                    />
                    <span
                        className={`text-sm ${
                            value.response === option
                                ? option === 'Yes'
                                    ? 'text-[#047857] font-semibold'
                                    : option === 'No'
                                      ? 'text-[#DC2626] font-semibold'
                                      : 'text-[#FF9800] font-semibold'
                                : 'text-[var(--erp-slate)] group-hover:text-[var(--erp-ink)]'
                        }`}
                    >
                        {option}
                    </span>
                </label>
            ))}
        </div>
    )
}

export default ResponseControl
