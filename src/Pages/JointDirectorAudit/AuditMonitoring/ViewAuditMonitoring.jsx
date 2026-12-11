import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ClipboardPen, TrendingUp, CalendarDays, MessageSquare } from 'lucide-react'
import { getAuditMonitoringById, statusBadgeColor, progressBarColor } from './auditMonitoringData'

const Section = ({ title, icon: Icon, children }) => (
    <div className='bg-[var(--erp-paper)] rounded-2xl shadow-2xs border border-[var(--erp-line)] overflow-hidden'>
        <div className='flex items-center gap-3 px-6 py-4 border-b border-[var(--erp-line)] bg-[var(--erp-canvas)]/70'>
            <div className='p-2.5 rounded-xl bg-[var(--erp-indigo)]/10'>
                <Icon className='w-5 h-5 text-[var(--erp-indigo)]' />
            </div>
            <h2 className='text-lg font-semibold text-[var(--erp-ink)]'>{title}</h2>
        </div>
        <div className='p-6'>{children}</div>
    </div>
)

const Field = ({ label, value }) => (
    <div className='flex flex-col gap-y-1'>
        <span className='text-base font-medium text-slate-600'>{label}</span>
        <span className='text-sm text-[var(--erp-ink)] whitespace-pre-wrap wrap-break-word'>{value}</span>
    </div>
)

const ViewAuditMonitoring = () => {
    const navigate = useNavigate()
    const { id } = useParams()
    const audit = getAuditMonitoringById(id)

    if (!audit) {
        return (
            <section className='space-y-6'>
                <button
                    type='button'
                    onClick={() => navigate('/joint-director-audit/audit-monitoring')}
                    className='inline-flex items-center gap-2 text-sm text-[var(--erp-indigo)] border border-[var(--erp-indigo)] rounded-xl px-4 py-2 hover:bg-[var(--erp-indigo)] hover:text-white transition-colors cursor-pointer'
                >
                    <ArrowLeft size={18} />
                    Back to list
                </button>
                <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-8 text-center text-[var(--erp-slate)]'>
                    Audit monitoring record not found or could not be loaded.
                </div>
            </section>
        )
    }

    return (
        <section className='space-y-6'>
            <button
                type='button'
                onClick={() => navigate('/joint-director-audit/audit-monitoring')}
                className='inline-flex items-center gap-2 text-sm text-[var(--erp-indigo)] border border-[var(--erp-indigo)] rounded-xl px-4 py-2 hover:bg-[var(--erp-indigo)] hover:text-white transition-colors cursor-pointer'
            >
                <ArrowLeft size={18} />
                Back to list
            </button>

            <div className='bg-white rounded-2xl border border-[var(--erp-line)] shadow-xs p-4'>
                <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
                    <div>
                        <p className='text-sm text-[var(--erp-slate)]'>
                            Audit ID: <span className='font-medium text-[var(--erp-ink)]'>{audit.id}</span>
                        </p>
                        <h1 className='text-2xl font-semibold text-[var(--erp-ink)] mt-1'>{audit.title}</h1>
                        <p className='text-sm text-[var(--erp-slate)] mt-1'>{audit.department} · {audit.auditor}</p>
                    </div>
                    <span className={`px-3 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap self-start ${statusBadgeColor[audit.status]}`}>
                        {audit.status}
                    </span>
                </div>
                <div className='mt-4'>
                    <div className='flex justify-between text-sm mb-1.5'>
                        <span className='text-slate-600'>Overall progress</span>
                        <span className='font-semibold text-[var(--erp-ink)]'>{audit.progress}%</span>
                    </div>
                    <div className='h-2.5 bg-[var(--erp-canvas)] rounded-full overflow-hidden'>
                        <div
                            className={`h-full rounded-full transition-[width] ${progressBarColor(audit.progress)}`}
                            style={{ width: `${audit.progress}%` }}
                        />
                    </div>
                </div>
            </div>

            <Section title='Audit Information' icon={ClipboardPen}>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                    <Field label='Audit Name' value={audit.title} />
                    <Field label='Department' value={audit.department} />
                    <Field label='Auditor' value={audit.auditor} />
                </div>
            </Section>

            <Section title='Progress' icon={TrendingUp}>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                    <div className='flex flex-col gap-y-1'>
                        <span className='text-base font-medium text-slate-600'>Audit Completion %</span>
                        <div className='flex items-center gap-3 mt-1'>
                            <div className='flex-1 h-2 bg-[var(--erp-canvas)] rounded-full overflow-hidden max-w-[160px]'>
                                <div
                                    className={`h-full rounded-full ${progressBarColor(audit.completionPercent)}`}
                                    style={{ width: `${audit.completionPercent}%` }}
                                />
                            </div>
                            <span className='text-lg font-semibold text-[var(--erp-ink)]'>{audit.completionPercent}%</span>
                        </div>
                    </div>
                    <Field label='Findings Count' value={audit.findingsCount} />
                    <Field label='Compliance Score' value={`${audit.complianceScore}%`} />
                </div>
            </Section>

            <Section title='Timeline' icon={CalendarDays}>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                    <Field label='Started Date' value={audit.startedDate} />
                    <Field label='Due Date' value={audit.dueDate} />
                </div>
            </Section>

            <Section title='Notes' icon={MessageSquare}>
                <div className='grid grid-cols-1 gap-6'>
                    <Field label='Auditor Comments' value={audit.auditorComments} />
                    <Field label='Escalations' value={audit.escalations} />
                </div>
            </Section>
        </section>
    )
}

export default ViewAuditMonitoring
