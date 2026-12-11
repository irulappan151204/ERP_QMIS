import React from 'react'
import { getComplianceColor } from '../auditReportsOverviewData'

const highlightClass = {
    warning: 'font-semibold text-[#FF9800]',
    success: 'font-semibold text-[#047857]',
}

const AuditReportsDataTable = ({ title, columns, rows, maxRows }) => {
    const displayRows = maxRows ? rows.slice(0, maxRows) : rows

    return (
        <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
            {title && <h2 className='text-xl font-medium text-[var(--erp-ink)] mb-4'>{title}</h2>}
            <div className='relative overflow-x-auto'>
                <table className='w-full text-sm text-left tabular-nums'>
                    <thead className='text-xs bg-[var(--erp-canvas)] whitespace-nowrap rounded-lg'>
                        <tr>
                            {columns.map((column, index) => (
                                <th
                                    key={column.key}
                                    className={`px-2 py-3.5 text-[var(--erp-ink)] font-medium uppercase ${
                                        index === 0 ? 'rounded-s-lg' : index === columns.length - 1 ? 'rounded-e-lg' : ''
                                    }`}
                                >
                                    {column.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {displayRows.map((row) => (
                            <tr
                                key={row.id ?? row.auditId ?? row.observationId ?? `${row.department}-${row.rank ?? row.riskArea ?? ''}`}
                                className='border-b text-[var(--erp-slate)] border-[var(--erp-line)] hover:bg-slate-50'
                            >
                                {columns.map((column, index) => {
                                    const value = row[column.key] ?? '—'
                                    const badgeClass = column.badgeMap?.[value]
                                    const colorValue = column.colorKey ? row[column.colorKey] : null
                                    const displayValue = column.suffix && typeof value === 'number' ? `${value}${column.suffix}` : value

                                    return (
                                        <td key={column.key} className={`px-2 py-4 ${index === 0 ? 'rounded-s-lg' : ''}`}>
                                            {column.badge ? (
                                                <span className={`inline-flex px-2 py-1 rounded-lg text-xs font-semibold ${badgeClass ?? 'bg-[#66708533] text-[var(--erp-slate)]'}`}>
                                                    {value}
                                                </span>
                                            ) : column.colorKey ? (
                                                <span className='font-semibold' style={{ color: getComplianceColor(colorValue) }}>
                                                    {displayValue}
                                                </span>
                                            ) : column.highlight ? (
                                                <span className={highlightClass[column.highlight]}>{displayValue}</span>
                                            ) : (
                                                displayValue
                                            )}
                                        </td>
                                    )
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <p className='text-sm font-medium text-[var(--erp-indigo)] mt-4'>
                Showing {displayRows.length} of {rows.length} {rows.length === 1 ? 'entry' : 'entries'}
                {maxRows && rows.length > maxRows ? ` (preview)` : ''}
            </p>
        </div>
    )
}

export default AuditReportsDataTable
