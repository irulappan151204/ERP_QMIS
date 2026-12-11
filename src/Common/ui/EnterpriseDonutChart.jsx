import React, { useMemo } from 'react'
import ReactECharts from 'echarts-for-react'
import FeedbackState from './FeedbackState'

const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

const EnterpriseDonutChart = ({
    title = 'Distribution',
    data = [],
    height = 240,
    onSliceClick,
    onItemClick,
    className = '',
}) => {
    const isInteractive = Boolean(onSliceClick || onItemClick)

    const handleSelect = React.useCallback((name, value, index) => {
        onSliceClick?.(name, value, index)
        onItemClick?.(name, value, index)
    }, [onSliceClick, onItemClick])

    const onEvents = useMemo(() => {
        if (!isInteractive) return {}
        return {
            click: (params) => {
                handleSelect(params.name, params.value, params.dataIndex)
            },
        }
    }, [isInteractive, handleSelect])

    const option = useMemo(() => ({
        animation: !prefersReducedMotion(),
        tooltip: {
            trigger: 'item',
            backgroundColor: '#1E293B',
            borderColor: '#334155',
            textStyle: { color: '#FFFFFF', fontSize: 12 },
            formatter: (params) =>
                `${params.name}: <b>${params.value}%</b>${
                    isInteractive ? '<br/><span style="color:#CBD5E1;font-size:11px;">Click to filter</span>' : ''
                }`,
        },
        series: [
            {
                type: 'pie',
                radius: ['52%', '78%'],
                center: ['50%', '50%'],
                avoidLabelOverlap: false,
                cursor: isInteractive ? 'pointer' : 'default',
                itemStyle: {
                    borderRadius: 4,
                    borderColor: '#FFFFFF',
                    borderWidth: 2,
                },
                label: { show: false },
                labelLine: { show: false },
                data: data.map((d) => ({
                    name: d.name,
                    value: d.value,
                    itemStyle: { color: d.color },
                })),
            },
        ],
    }), [data, isInteractive])

    return (
        <div className={`rounded-[1.25rem] border border-slate-200/80 bg-white p-5 shadow-xs ${className}`}>
            <div className='flex items-center justify-between mb-2 gap-2'>
                <h3 className='text-sm font-semibold tracking-tight text-slate-900'>
                    {title}
                </h3>
                {isInteractive && (
                    <span className='text-xs text-slate-600 font-medium'>Select slice to filter</span>
                )}
            </div>

            {!data.length ? (
                <FeedbackState
                    kind='empty'
                    compact
                    title='No distribution data'
                    description='Records will populate this chart once available.'
                />
            ) : (
                <div className='flex flex-col sm:flex-row items-center justify-between gap-4'>
                    <div className='w-full sm:w-1/2'>
                        <ReactECharts
                            option={option}
                            onEvents={onEvents}
                            style={{ height, width: '100%', cursor: isInteractive ? 'pointer' : 'default' }}
                            opts={{ renderer: 'svg' }}
                        />
                    </div>

                    <div className='w-full sm:w-1/2 space-y-1.5 sm:pr-2 text-xs'>
                        {data.map((item, idx) => {
                            const content = (
                                <>
                                    <div className='flex items-center gap-2 min-w-0'>
                                        <span
                                            className='size-2.5 rounded-full shrink-0'
                                            style={{ backgroundColor: item.color }}
                                        />
                                        <span className='font-medium text-slate-700 truncate'>
                                            {item.name}
                                        </span>
                                    </div>
                                    <span className='font-semibold text-slate-800 tabular-nums shrink-0'>
                                        {item.value}%
                                    </span>
                                </>
                            )

                            return isInteractive ? (
                                <button
                                    key={item.name}
                                    type='button'
                                    onClick={() => handleSelect(item.name, item.value, idx)}
                                    className='flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-slate-50 cursor-pointer'
                                >
                                    {content}
                                </button>
                            ) : (
                                <div key={item.name} className='flex items-center justify-between gap-2 rounded-lg px-2 py-1.5'>
                                    {content}
                                </div>
                            )
                        })}
                    </div>
                </div>
            )}
        </div>
    )
}

export default EnterpriseDonutChart
