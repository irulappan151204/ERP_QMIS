import React from 'react'
import { useNavigate } from 'react-router-dom'
import { TrendingUp, TrendingDown, ArrowUpRight } from 'lucide-react'

const EnterpriseKpiCard = ({
    title,
    value,
    change,
    isPositive,
    context,
    to,
    onClick,
    className = '',
}) => {
    const navigate = useNavigate()
    const isInteractive = Boolean(to || onClick)

    const handleClick = () => {
        if (onClick) {
            onClick()
        } else if (to) {
            navigate(to)
        }
    }

    const handleKeyDown = (e) => {
        if (!isInteractive) return
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            handleClick()
        }
    }

    const hasChange = change !== undefined && change !== null
    const positive = isPositive !== undefined
        ? isPositive
        : String(change || '').startsWith('+')

    return (
        <div
            onClick={isInteractive ? handleClick : undefined}
            onKeyDown={isInteractive ? handleKeyDown : undefined}
            role={isInteractive ? 'button' : undefined}
            tabIndex={isInteractive ? 0 : undefined}
            aria-label={isInteractive ? `${title}: ${value}. Open details.` : undefined}
            className={`group relative flex flex-col justify-between rounded-[1.25rem] border border-[#C7D2FE]/90 bg-[#EEF2FF] p-5 shadow-xs transition-[transform,box-shadow,border-color] duration-200 ${
                isInteractive
                    ? 'cursor-pointer hover:shadow-md hover:border-[var(--erp-indigo)]/50 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-[var(--erp-indigo)]'
                    : ''
            } ${className}`}
        >
            <div>
                <div className='flex items-center justify-between gap-2'>
                    <p className='text-xs font-medium text-slate-700 tracking-wide'>
                        {title}
                    </p>
                    {isInteractive && (
                        <ArrowUpRight
                            size={14}
                            className='text-slate-600 group-hover:text-[var(--erp-indigo)] transition-colors shrink-0'
                            aria-hidden='true'
                        />
                    )}
                </div>
                <div className='mt-2.5 flex items-baseline justify-between gap-3'>
                    <span className='text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 tabular-nums group-hover:text-[var(--erp-ink)] transition-colors'>
                        {value}
                    </span>
                    {hasChange && (
                        <div className='flex items-center gap-1 text-xs font-semibold text-slate-700 tabular-nums shrink-0'>
                            <span>{change}</span>
                            {positive ? (
                                <TrendingUp size={13} aria-hidden='true' className='text-emerald-700' />
                            ) : (
                                <TrendingDown size={13} aria-hidden='true' className='text-rose-700' />
                            )}
                        </div>
                    )}
                </div>
            </div>

            {context && (
                <p className='mt-2 text-xs text-slate-600 line-clamp-1'>
                    {context}
                </p>
            )}
        </div>
    )
}

export default EnterpriseKpiCard
