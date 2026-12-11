import React from 'react'
import { ShieldCheck } from 'lucide-react'

const PortalTransitionLoader = ({
    title = 'Loading role workspace',
    subtitle = 'Preparing navigation, permissions, and dashboard data.',
    roleLabel = '',
    userName = '',
    kind = 'loading',
}) => {
    return (
        <main
            data-loading-kind={kind}
            role='status'
            aria-live='polite'
            aria-busy='true'
            className='fixed inset-0 z-500 grid min-h-screen place-items-center bg-[var(--erp-canvas)] px-4'
        >
            <div className='w-full max-w-md rounded-2xl border border-[var(--erp-line)] bg-white p-8 text-center shadow-sm'>
                <div className='relative mx-auto mb-5 flex size-16 items-center justify-center'>
                    <span
                        aria-hidden='true'
                        className='absolute inset-0 rounded-full border-2 border-[#C7D2FE]'
                    />
                    <span
                        aria-hidden='true'
                        className='erp-orbit-ring absolute inset-0 rounded-full border-2 border-transparent border-t-[var(--erp-indigo)] border-r-[var(--erp-indigo)]'
                    />
                    <span className='flex size-11 items-center justify-center rounded-xl bg-[#EEF2FF] text-[var(--erp-indigo)]'>
                        <ShieldCheck className='size-6' aria-hidden='true' />
                    </span>
                </div>

                {roleLabel && (
                    <span className='mb-2 inline-flex items-center rounded-full border border-[#C7D2FE] bg-[#EEF2FF] px-3 py-0.5 text-xs font-semibold text-[var(--erp-indigo)]'>
                        {roleLabel}
                    </span>
                )}

                <h1 className='text-lg font-bold tracking-tight text-[var(--erp-ink)]'>
                    {userName ? `Welcome, ${userName}` : title}
                </h1>

                <p className='mt-1.5 text-sm text-[var(--erp-slate)]'>
                    {userName ? title : subtitle}
                </p>

                <div
                    aria-hidden='true'
                    className='mt-6 h-1.5 w-full overflow-hidden rounded-full bg-[#EEF2FF]'
                >
                    <div className='erp-progress-bar h-full w-2/5 rounded-full bg-[var(--erp-indigo)]' />
                </div>

                <p className='mt-3 text-xs font-medium text-slate-500'>
                    Opening dashboard workspace...
                </p>
            </div>
        </main>
    )
}

export default PortalTransitionLoader
