import React from 'react'
import { CheckCircle2, Circle } from 'lucide-react'

const ObservationTimeline = ({ timeline }) => (
    <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
        <h3 className='text-base font-semibold text-[var(--erp-ink)] mb-4'>Observation Timeline</h3>
        <div className='space-y-0'>
            {timeline.map((item, index) => (
                <div key={item.stage} className='flex gap-3'>
                    <div className='flex flex-col items-center'>
                        {item.done ? (
                            <CheckCircle2 size={18} className='text-[#047857] shrink-0' />
                        ) : (
                            <Circle size={18} className='text-[var(--erp-line-strong)] shrink-0' />
                        )}
                        {index < timeline.length - 1 && (
                            <div className={`w-0.5 flex-1 min-h-[24px] ${item.done ? 'bg-[#047857]' : 'bg-[var(--erp-canvas)]'}`} />
                        )}
                    </div>
                    <div className='pb-4'>
                        <p className={`text-sm font-medium ${item.done ? 'text-[var(--erp-ink)]' : 'text-slate-600'}`}>
                            {item.stage}
                        </p>
                        {item.done && item.date && (
                            <p className='text-xs text-[var(--erp-slate)] mt-0.5'>
                                {item.date} · {item.time}
                            </p>
                        )}
                    </div>
                </div>
            ))}
        </div>
    </div>
)

export default ObservationTimeline
