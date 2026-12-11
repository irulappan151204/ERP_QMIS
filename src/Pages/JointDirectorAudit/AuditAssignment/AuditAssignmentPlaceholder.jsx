import React from 'react'

const AuditAssignmentPlaceholder = ({ title, description }) => (
    <section>
        <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-8 text-center'>
            <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>{title}</h2>
            <p className='text-sm text-[var(--erp-slate)] mt-2'>{description}</p>
        </div>
    </section>
)

export default AuditAssignmentPlaceholder
