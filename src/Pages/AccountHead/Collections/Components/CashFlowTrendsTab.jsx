import React from 'react'
import {
    CASH_FLOW_SUMMARY,
    SPENDING_PATTERN,
} from '../collectionsData'
import { FlowBars, Panel, SummaryCards } from './CollectionsShared'

const CashFlowTrendsTab = () => (
    <div className='space-y-6'>
        <SummaryCards cards={CASH_FLOW_SUMMARY} />

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
            <Panel title='Spending pattern by category (6-month avg.)'>
                <FlowBars
                    items={SPENDING_PATTERN.map((item) => ({
                        label: item.label,
                        amount: item.percent,
                        value: item.value,
                        tone: 'out',
                    }))}
                />
            </Panel>

            <Panel title='Seasonal collection pattern'>
                <p className='text-sm text-[var(--erp-slate)] leading-relaxed'>
                    Collections peak in
                    {' '}
                    <span className='font-semibold text-[var(--erp-ink)]'>April–May</span>
                    {' '}
                    (Term 1 due dates) and
                    {' '}
                    <span className='font-semibold text-[var(--erp-ink)]'>November</span>
                    {' '}
                    (Term 2). Expect a dip in collection rate during
                    {' '}
                    <span className='font-semibold text-[var(--erp-ink)]'>June–July</span>
                    {' '}
                    as new-admission processing overlaps with due reminders.
                </p>
                <div className='mt-6 pt-4 border-t border-[var(--erp-line)] space-y-3'>
                    <div className='flex items-center justify-between text-sm'>
                        <span className='text-[var(--erp-slate)]'>Peak month (collections)</span>
                        <span className='font-semibold text-[var(--erp-ink)]'>April · ₹48.2L</span>
                    </div>
                    <div className='flex items-center justify-between text-sm'>
                        <span className='text-[var(--erp-slate)]'>Lowest month (collections)</span>
                        <span className='font-semibold text-[var(--erp-ink)]'>July · ₹19.6L</span>
                    </div>
                </div>
            </Panel>
        </div>
    </div>
)

export default CashFlowTrendsTab
