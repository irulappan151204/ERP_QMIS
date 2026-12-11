import React, { useMemo } from 'react'
import ReactECharts from 'echarts-for-react'
import FeedbackState from './FeedbackState'

const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

const EnterpriseBarChart = ({
    title = 'Category Comparison',
    categories = [],
    data = [],
    barColor = '#3F46C7',
    height = 240,
    unit = '',
    onBarClick,
    onItemClick,
    className = '',
}) => {
    const isInteractive = Boolean(onBarClick || onItemClick)

    const onEvents = useMemo(() => {
        if (!isInteractive) return {}
        return {
            click: (params) => {
                onBarClick?.(params.name, params.value, params.dataIndex)
                onItemClick?.(params.name, params.value, params.dataIndex)
            },
        }
    }, [isInteractive, onBarClick, onItemClick])

    const option = useMemo(() => ({
        animation: !prefersReducedMotion(),
        tooltip: {
            trigger: 'axis',
            backgroundColor: '#1E293B',
            borderColor: '#334155',
            textStyle: { color: '#FFFFFF', fontSize: 12 },
            formatter: (params) => {
                const item = params[0]
                if (!item) return ''
                return `<div class="p-1 text-xs"><b>${item.name}</b>: ${item.value}${unit}${
                    isInteractive ? '<br/><span style="color:#CBD5E1;font-size:11px;">Click to filter details</span>' : ''
                }</div>`
            },
        },
        grid: {
            left: 24,
            right: 16,
            top: 20,
            bottom: 24,
            containLabel: true,
        },
        xAxis: {
            type: 'category',
            data: categories,
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: { color: '#5B6475', fontSize: 12 },
        },
        yAxis: {
            type: 'value',
            splitLine: {
                lineStyle: {
                    color: '#F1F5F9',
                    type: 'solid',
                },
            },
            axisLabel: {
                color: '#5B6475',
                fontSize: 12,
                formatter: (val) => (val === 0 ? '0' : `${val}${unit}`),
            },
        },
        series: [
            {
                type: 'bar',
                data,
                barWidth: 26,
                cursor: isInteractive ? 'pointer' : 'default',
                itemStyle: {
                    color: barColor,
                    borderRadius: [8, 8, 8, 8],
                },
                emphasis: {
                    itemStyle: {
                        color: '#3038A8',
                    },
                },
            },
        ],
    }), [categories, data, barColor, unit, isInteractive])

    return (
        <div className={`rounded-[1.25rem] border border-slate-200/80 bg-white p-5 shadow-xs ${className}`}>
            <div className='flex items-center justify-between mb-2 gap-2'>
                <h3 className='text-sm font-semibold tracking-tight text-slate-900'>
                    {title}
                </h3>
                {isInteractive && (
                    <span className='text-xs text-slate-600 font-medium'>Select bar to filter</span>
                )}
            </div>

            {!data.length ? (
                <FeedbackState
                    kind='empty'
                    compact
                    title='No comparison data'
                    description='Records will populate this chart once available.'
                />
            ) : (
                <>
                    <ReactECharts
                        option={option}
                        onEvents={onEvents}
                        style={{ height, width: '100%', cursor: isInteractive ? 'pointer' : 'default' }}
                        opts={{ renderer: 'svg' }}
                    />
                    <details className='mt-2 text-xs text-slate-600'>
                        <summary className='cursor-pointer font-medium hover:text-[var(--erp-indigo)]'>
                            View data table
                        </summary>
                        <div className='mt-2 overflow-x-auto'>
                            <table className='w-full text-left text-xs tabular-nums border-collapse'>
                                <thead>
                                    <tr className='border-b border-slate-200 text-slate-600'>
                                        <th className='py-1.5 pr-3 font-semibold'>Category</th>
                                        <th className='py-1.5 font-semibold'>Value</th>
                                    </tr>
                                </thead>
                                <tbody className='divide-y divide-slate-100'>
                                    {categories.map((cat, idx) => (
                                        <tr key={cat}>
                                            <td className='py-1.5 pr-3 font-medium text-slate-800'>{cat}</td>
                                            <td className='py-1.5'>{data[idx] ?? '—'}{unit}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </details>
                </>
            )}
        </div>
    )
}

export default EnterpriseBarChart
