import React from 'react'

const PagePlaceholder = ({ title, subtitle }) => (
    <section className='space-y-6'>
        <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-8'>
            <h2 className='text-xl font-semibold text-[var(--erp-ink)]'>{title}</h2>
            {subtitle && <p className='text-sm text-[var(--erp-slate)] mt-2'>{subtitle}</p>}
            <p className='text-sm text-[var(--erp-slate)] mt-4'>This page will be implemented next.</p>
        </div>
    </section>
)

export default PagePlaceholder
