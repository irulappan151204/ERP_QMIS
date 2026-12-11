import React from 'react'

const FindingsPanel = ({ findings }) => (
    <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
        <h3 className='text-lg font-semibold text-[var(--erp-ink)] mb-4'>Findings Summary</h3>
        <div className='grid grid-cols-2 sm:grid-cols-4 gap-3'>
            <div className='rounded-xl bg-[var(--erp-indigo)]/10 p-3 text-center'>
                <p className='text-xs text-slate-600 uppercase'>Total Findings</p>
                <p className='text-xl font-bold text-[var(--erp-indigo)] mt-1'>{findings.totalFindings}</p>
            </div>
            <div className='rounded-xl bg-[#047857]/10 p-3 text-center'>
                <p className='text-xs text-slate-600 uppercase'>Yes</p>
                <p className='text-xl font-bold text-[#047857] mt-1'>{findings.yes}</p>
            </div>
            <div className='rounded-xl bg-[#DC2626]/10 p-3 text-center'>
                <p className='text-xs text-slate-600 uppercase'>No</p>
                <p className='text-xl font-bold text-[#DC2626] mt-1'>{findings.no}</p>
            </div>
            <div className='rounded-xl bg-[#FF9800]/10 p-3 text-center'>
                <p className='text-xs text-slate-600 uppercase'>Critical Answered</p>
                <p className='text-xl font-bold text-[#FF9800] mt-1'>{findings.criticalAnswered}</p>
            </div>
        </div>
    </div>
)

export default FindingsPanel
