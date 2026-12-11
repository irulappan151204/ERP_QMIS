import React from 'react'

const EnterpriseBreakdownCard = ({
    title = 'Department Breakdown',
    items = [
        { label: 'Academics', level: 3, value: '62%' },
        { label: 'Administration', level: 2, value: '45%' },
        { label: 'Transport', level: 2, value: '38%' },
        { label: 'Maintenance', level: 1, value: '24%' },
    ],
    className = '',
}) => {
    return (
        <div className={`flex flex-col justify-between rounded-[1.25rem] border border-slate-200/80 bg-white p-5 shadow-xs ${className}`}>
            <h3 className='text-sm font-semibold tracking-tight text-slate-900 mb-4'>
                {title}
            </h3>

            {!items.length ? (
                <p className='py-6 text-center text-xs text-[var(--erp-slate)]'>No breakdown data available.</p>
            ) : (
                <div className='space-y-4'>
                    {items.map((item) => (
                        <div key={item.label} className='flex items-center justify-between gap-3 text-xs'>
                            <span className='font-medium text-slate-700 truncate max-w-[140px]'>
                                {item.label}
                            </span>

                            <div className='flex items-center gap-1 shrink-0'>
                                <span className={`h-1 w-4 rounded-full ${item.level >= 1 ? 'bg-slate-900' : 'bg-slate-200'}`} />
                                <span className={`h-1 w-4 rounded-full ${item.level >= 2 ? 'bg-slate-900' : 'bg-slate-200'}`} />
                                <span className={`h-1 w-4 rounded-full ${item.level >= 3 ? 'bg-slate-900' : 'bg-slate-200'}`} />
                                {item.value && (
                                    <span className='ml-2 text-xs font-semibold text-slate-600 tabular-nums w-10 text-right'>
                                        {item.value}
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default EnterpriseBreakdownCard
